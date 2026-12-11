JSA.lesson({
  id: 'l1-3',
  title: 'Where is JavaScript Used?',
  objectives: [
    'Name at least five different places where JavaScript is used.',
    'Explain the difference between the front end and the back end of an app or website.',
    'Explain what Node.js is and why it made JavaScript so much more powerful.',
    'Write a short program that shows a list using several `console.log` statements.'
  ],
  explanation: [
    'JavaScript started life inside web browsers in 1995. Today it has escaped the browser and is used almost **everywhere**. That is one of the best reasons to learn it as your first language: one language, lots of places.',
    '**Websites.** Nearly every website uses JavaScript. Search boxes that suggest words as you type, video player buttons, menus that slide open, maps you can drag around and "like" buttons that update instantly are all powered by JavaScript.',
    '**Browser games.** Many games you can play in a browser tab — puzzles, platformers, racing games — are made with JavaScript together with HTML and CSS. The famous word game *Wordle* started life as a simple web page. Game tools such as *Phaser* help programmers build these games.',
    '**Phone apps and desktop apps.** Tools like *React Native* let programmers write phone apps in JavaScript that work on both iPhone and Android. A tool called *Electron* lets them build computer apps from web technology. **VS Code** — the code editor you will use in this course — is built that way, and so are the desktop apps for *Discord* and *Slack*.',
    '**Servers.** A **server** is a powerful computer that stores websites and data and sends them out to people who ask for them. In 2009, a tool called **Node.js** let JavaScript run *outside* the browser, on servers. Now one language can power both the **front end** (the part of an app you see and click) and the **back end** (the hidden part that stores and checks data, like saving high scores or checking passwords).',
    '**Robots and gadgets.** JavaScript can even control electronics. The **BBC micro:bit**, used in lots of UK schools, can be programmed in Microsoft MakeCode, which has a JavaScript view. Libraries such as *Johnny-Five* let JavaScript control robots built with Arduino boards. Everyday objects connected to the internet — smart lights, smart speakers, weather sensors — are called the **Internet of Things (IoT)**, and JavaScript runs on some of them too.',
    'Different places, same language. The `console.log` you are learning now works in browsers, in Node.js on servers, and in lots of other places. Everything you learn in this course is a skill you can take anywhere.'
  ],
  keyTerms: [
    { term: 'front end', meaning: 'The part of an app or website that you see and interact with: buttons, pictures, menus.' },
    { term: 'back end', meaning: 'The hidden part of an app that runs on a server: storing data, checking passwords, saving scores.' },
    { term: 'server', meaning: 'A powerful computer that stores websites and data and sends them to anyone who asks.' },
    { term: 'Node.js', meaning: 'A tool (released in 2009) that lets JavaScript run outside the browser, for example on servers.' },
    { term: 'Internet of Things (IoT)', meaning: 'Everyday objects connected to the internet, such as smart lights and smart speakers.' },
    { term: 'app', meaning: 'Short for "application": a program people use, such as a game, a chat app or a code editor.' }
  ],
  realLife: {
    emoji: '🔍',
    title: 'A day of spotting JavaScript',
    text: 'Follow Zara through one day. At breakfast she checks the weather on a website — JavaScript draws the moving rain map. At school her class programs a **micro:bit** to show a smiley face — in MakeCode they can switch from blocks to JavaScript. After school she plays a puzzle game in a browser tab — built with JavaScript. In the evening she chats with her cousin on **Discord** on the family laptop — the desktop app is built with JavaScript (Electron). When she gets a new high score, a **server** running JavaScript (Node.js) might be the one saving it. JavaScript was with her all day, and she never even noticed!'
  },
  visual: [
    {
      type: 'cards',
      caption: 'Six places where JavaScript is used',
      items: [
        { emoji: '🌐', title: 'Websites', text: 'Menus, search suggestions, video controls, interactive maps.' },
        { emoji: '🎮', title: 'Browser games', text: 'Puzzle, platform and racing games that run in a browser tab.' },
        { emoji: '📱', title: 'Phone apps', text: 'Apps for iPhone and Android built with tools like React Native.' },
        { emoji: '💻', title: 'Desktop apps', text: 'VS Code, plus the Discord and Slack desktop apps (built with Electron).' },
        { emoji: '🗄️', title: 'Servers', text: 'Node.js runs JavaScript on servers that store and send data.' },
        { emoji: '🤖', title: 'Robots and gadgets', text: 'micro:bit (MakeCode), Arduino robots (Johnny-Five), smart devices.' }
      ]
    },
    {
      type: 'compare',
      caption: 'Front end and back end: two halves of one app',
      columns: [
        { title: 'Front end (what you see)', emoji: '🖥️', points: ['Runs in your browser or app', 'Buttons, pictures, menus, animations', 'Example: the "Play" button in a game'] },
        { title: 'Back end (behind the scenes)', emoji: '🗄️', points: ['Runs on a server', 'Stores and checks data', 'Example: saving everyone\'s high scores'] }
      ]
    }
  ],
  syntax: {
    code: 'console.log("First item");\nconsole.log("Second item");\nconsole.log("Third item");',
    notes: [
      'Each `console.log` statement shows **one line**. To show a list, use one statement per item.',
      'The items appear in the same order as your statements: top to bottom.',
      'Text goes inside double quotes. Numbers, like `6`, do not need quotes.'
    ]
  },
  example: {
    title: 'The JavaScript World Tour',
    code: `console.log("=== JavaScript World Tour ===");
console.log("Stop 1: Websites - menus, maps and video buttons");
console.log("Stop 2: Browser games - puzzles and platformers");
console.log("Stop 3: Phone apps - built with React Native");
console.log("Stop 4: Desktop apps - like VS Code");
console.log("Stop 5: Servers - powered by Node.js");
console.log("Stop 6: Robots and gadgets - like the micro:bit");
console.log("Places visited:", 6);`,
    output: `=== JavaScript World Tour ===
Stop 1: Websites - menus, maps and video buttons
Stop 2: Browser games - puzzles and platformers
Stop 3: Phone apps - built with React Native
Stop 4: Desktop apps - like VS Code
Stop 5: Servers - powered by Node.js
Stop 6: Robots and gadgets - like the micro:bit
Places visited: 6`
  },
  lineByLine: [
    { code: 'console.log("=== JavaScript World Tour ===");', explain: 'A heading. The `===` signs are just characters inside the text, so they are shown exactly as typed. They make the heading stand out.' },
    { code: 'console.log("Stop 1: Websites - menus, maps and video buttons");', explain: 'The first stop on the tour. Everything inside the quotes — the colon, the dash, the commas — is part of the message.' },
    { code: 'console.log("Stop 5: Servers - powered by Node.js");', explain: 'Node.js lets JavaScript run on servers. Notice that the dot in `Node.js` is inside the quotes, so it is just part of the text.' },
    { code: 'console.log("Stop 6: Robots and gadgets - like the micro:bit");', explain: 'The last stop. Each statement shows one line, so six stops need six statements.' },
    { code: 'console.log("Places visited:", 6);', explain: 'Some text, a comma, then the number `6` (no quotes, because it is a number). The console shows them with a space between: `Places visited: 6`.' }
  ],
  mistakes: [
    {
      title: 'Thinking JavaScript only works in browsers',
      wrong: `console.log("JavaScript only works inside web browsers");`,
      right: `console.log("JavaScript runs in browsers, on servers, in apps and on robots");`,
      why: 'This program runs fine, but the **fact** it shows is out of date! Since Node.js arrived in 2009, JavaScript also runs on servers, and tools like Electron and React Native let it power desktop and phone apps.'
    },
    {
      title: 'Forgetting the quotes around text',
      wrong: `console.log(Stop 1: Websites);`,
      right: `console.log("Stop 1: Websites");`,
      why: 'Without quotes, JavaScript tries to read `Stop 1: Websites` as code, does not understand it, and shows a `SyntaxError`. Quotes tell JavaScript: "this is just text — show it as it is".'
    },
    {
      title: 'Mixing up front end and back end',
      wrong: `console.log("Saving high scores is front-end work");`,
      right: `console.log("Saving high scores is back-end work");`,
      why: 'The **front end** is what you see and click in your browser. Storing everyone\'s high scores happens on a **server**, so it is **back-end** work.'
    }
  ],
  teacher: {
    overview: 'This lesson shows students that JavaScript is **everywhere**, which makes it worth learning. The key ideas are the list of places (websites, games, phone and desktop apps, servers, robots and gadgets) and the **front end vs back end** split. The "aha": the apps and games they already use every day may be built with the language they are learning.',
    script: [
      'Ask: "Which apps, games and websites did you use this week?" Write a list on paper.',
      'Say: "JavaScript started in browsers, but now it is used in loads of places. Let\'s find out where." Show the six cards (visual).',
      'Go back to their list and play "Spot the JavaScript": for each item, discuss whether JavaScript could be involved (for any website, the answer is almost certainly yes).',
      'Explain front end and back end with a restaurant: the dining room (what customers see) is the front end; the kitchen (where the work happens out of sight) is the back end. Ask: "Is saving high scores front end or back end?" (Back end.)',
      'Say: "In 2009, Node.js let JavaScript run on servers too — so one language can do both halves."',
      'Run the World Tour example in the playground. Ask them to add a seventh stop of their own and change the last line to show 7.',
      'If you have a micro:bit at home or school, show MakeCode switching from Blocks to JavaScript — it is a great "wow" moment.',
      'Practice questions, then the mini quiz.'
    ],
    questionsToAsk: [
      'Name three places where JavaScript is used. (Any three of: websites, browser games, phone apps, desktop apps, servers, robots or gadgets.)',
      'What is the difference between the front end and the back end? (Front end = what you see and click; back end = the hidden part on a server that stores and checks data.)',
      'What did Node.js make possible? (Running JavaScript outside the browser, for example on servers.)',
      'Why is it useful that JavaScript runs in so many places? (You learn one language and can build many kinds of things.)'
    ],
    watchFor: [
      'Believing JavaScript is "only for websites".',
      'Confusing the front end and the back end — use the restaurant picture to sort it out.',
      'Thinking every app is made entirely in JavaScript. Many use several languages; JavaScript is just a very common one.'
    ],
    explorerTips: 'Use the six picture cards as a sorting game: print or draw them, then hold up real things (a phone, a laptop, a robot toy, a game) and let them match each one to a card. Keep front end / back end to the restaurant picture only.',
    challengerTips: 'Ask them to research one app they use and find out (with an adult) which technologies it is built with. Discuss why a company might choose one language for both the front end and the back end (sharing code, one team, fewer things to learn). Try the challenge question, which needs careful sorting.'
  },
  explorer: {
    analogy: 'Think of JavaScript like a **football**. You can play football in the park, at school, in a stadium or on the beach — it is the same ball and the same skills everywhere.\n\n- The **park** is a website.\n- The **school pitch** is a micro:bit project.\n- The **stadium** is a big app like VS Code or Discord.\n- The **training ground** behind the stadium, which fans never see, is the **server** (the back end).\n\nLearn the skills once and you can play anywhere!'
  },
  challenger: {
    deeper: 'Why did Node.js change everything? Before 2009, a team often needed one language for the **front end** (JavaScript, in the browser) and a different one for the **back end** (such as PHP, Java or Python, on the server). Node.js let teams use JavaScript for **both**. A programmer who can do both halves is called a **full-stack developer**.\n\nJavaScript has spread even further: NASA built a mission-control dashboard called *Open MCT* as a JavaScript web app. Many programmers also use **TypeScript**, which is JavaScript with extra checks added. It is turned into plain JavaScript before it runs — so learning JavaScript first is the perfect start.\n\nBack to code: `console.log` can work out sums for you before it shows them:',
    code: `console.log("Front-end places:", 4);
console.log("Back-end places:", 1);
console.log("Total places:", 4 + 1);`,
    output: `Front-end places: 4
Back-end places: 1
Total places: 5`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'Which tool lets JavaScript run on **servers**, outside the browser?',
      options: ['Phaser', 'Node.js', 'micro:bit', 'Wordle'],
      answer: 1,
      hints: ['It arrived in 2009 and its name ends in ".js".'],
      solution: '**Node.js** lets JavaScript run outside the browser, for example on servers. Phaser is a game tool, micro:bit is a small programmable board and Wordle is a game.'
    },
    {
      id: 'p2', type: 'tf',
      q: 'True or false: JavaScript can only be used inside a web browser.',
      answer: false,
      hints: ['Think about servers, desktop apps and robots.'],
      solution: '**False.** JavaScript also runs on servers (Node.js), in desktop apps (Electron, e.g. VS Code), in phone apps (React Native) and on some gadgets and robots.'
    },
    {
      id: 'p3', type: 'mcq',
      q: 'Which of these is a **front-end** job?',
      options: ['Storing millions of saved games', 'Checking a password against the saved one on a server', 'A menu that slides open when you click it', 'Keeping a backup of everyone\'s messages'],
      answer: 2,
      hints: ['The front end is the part you can see and click.'],
      solution: 'A **menu that slides open** is something you see and click in your browser, so it is front end. The other three happen on a server, out of sight: back end.'
    },
    {
      id: 'p4', type: 'predict',
      q: 'What will this program show?',
      code: `console.log("Places JavaScript runs:");
console.log("Browsers");
console.log("Servers");
console.log("Robots");`,
      answer: 'Places JavaScript runs:\nBrowsers\nServers\nRobots',
      hints: ['One `console.log` = one line.', 'Top to bottom!'],
      solution: 'Each statement shows one line, top to bottom: the heading first, then `Browsers`, `Servers` and `Robots`.'
    },
    {
      id: 'p5', type: 'fill',
      q: 'Complete the fact so the program shows `JavaScript on servers uses Node.js`.',
      code: `console.log("JavaScript on servers uses ___");`,
      blanks: [['Node.js', 'node.js']],
      output: 'JavaScript on servers uses Node.js',
      hints: ['Its name ends with ".js".'],
      solution: 'The tool is **Node.js**, so the statement is `console.log("JavaScript on servers uses Node.js");`.'
    },
    {
      id: 'p6', type: 'open',
      q: 'Pick a game, app or website **you** use. Describe one thing it does on the **front end** and one thing it probably does on the **back end**.',
      hints: ['Front end: something you see or click. Back end: something that must be stored or checked somewhere else.'],
      solution: 'Example for an online game: **front end** — the "Play" button and the moving characters on your screen; **back end** — saving your progress and the leaderboard on a server, so you can carry on from another device. Any answer that puts *visible, clickable* things in the front end and *stored or checked* data in the back end is correct.'
    },
    {
      id: 'p7', type: 'mcq', track: 'explorer',
      q: 'Which of these is **NOT** a place where JavaScript is used?',
      options: ['Websites', 'Browser games', 'A paper colouring book', 'Robots'],
      answer: 2,
      hints: ['JavaScript needs some kind of computer to run on.'],
      solution: 'A **paper colouring book** has no computer in it, so no JavaScript! Websites, browser games and robots can all use JavaScript.'
    },
    {
      id: 'p8', type: 'code', track: 'explorer',
      q: 'Write a program that shows these three lines, in this order:\n`Websites`\n`Games`\n`Robots`',
      starter: '',
      solutionCode: `console.log("Websites");
console.log("Games");
console.log("Robots");`,
      check: { output: 'Websites\nGames\nRobots' },
      hints: ['You need three `console.log` statements.', 'Put each word in double quotes.'],
      solution: 'Three statements, one per line: `console.log("Websites");`, `console.log("Games");` and `console.log("Robots");`.'
    },
    {
      id: 'p9', type: 'predict', track: 'challenger',
      q: 'A games company has 3 browser games, 2 phone apps and 1 server program, all written in JavaScript. What will this show?',
      code: `console.log("Browser games:", 3);
console.log("Phone apps:", 2);
console.log("JavaScript projects:", 3 + 2 + 1);`,
      answer: 'Browser games: 3\nPhone apps: 2\nJavaScript projects: 6',
      hints: ['The comma adds a space before the number.', 'Work out `3 + 2 + 1` first.'],
      solution: 'The first two lines show the text and numbers. On the last line, JavaScript adds `3 + 2 + 1` = **6** before showing it: `JavaScript projects: 6`.'
    },
    {
      id: 'p10', type: 'open', track: 'challenger',
      q: 'Before Node.js, many teams used JavaScript for the front end and a different language for the back end. Give **two** reasons why using JavaScript for **both** might be helpful.',
      hints: ['Think about the people in the team.', 'Think about code that both halves need, such as checking that an email address looks right.'],
      solution: 'Good reasons include: (1) programmers only need to learn **one language**, so anyone in the team can work on both halves; (2) some code can be **shared** between front end and back end instead of being written twice; (3) it is easier to switch between tasks without changing "language brain". Any two sensible reasons are correct.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Front end or back end?** Here are four jobs from a game app, in this order:\n\n1. Saving everyone\'s high scores\n2. A button that changes colour when clicked\n3. Checking a password when you log in\n4. A menu that slides open\n\nWrite a program that shows the heading `Front end:` followed by the front-end jobs, then the heading `Back end:` followed by the back-end jobs. Keep the jobs in each group in the **same order** as the list above. Copy the job text exactly.',
    starter: 'console.log("Front end:");\n',
    solutionCode: `console.log("Front end:");
console.log("A button that changes colour when clicked");
console.log("A menu that slides open");
console.log("Back end:");
console.log("Saving everyone's high scores");
console.log("Checking a password when you log in");`,
    check: { output: 'Front end:\nA button that changes colour when clicked\nA menu that slides open\nBack end:\nSaving everyone\'s high scores\nChecking a password when you log in' },
    hints: [
      'First sort the four jobs: which ones can you **see and click**? Which ones happen **on a server**?',
      'Two jobs are front end and two are back end.',
      'An apostrophe like the one in `everyone\'s` is fine inside double quotes — just type it.'
    ],
    solution: 'The button and the sliding menu are things you see and click, so they are **front end**. Saving high scores and checking passwords happen on a server, so they are **back end**. Write the `Front end:` heading, its two jobs, then the `Back end:` heading and its two jobs, keeping the original order within each group. Planning the groups *before* typing is good algorithm thinking.'
  },
  quiz: [
    {
      q: 'Which of these can JavaScript be used to build?',
      options: ['Only websites', 'Only phone apps', 'Websites, games, apps, servers and even robots', 'Only games'],
      answer: 2,
      hint: 'Remember the six cards.',
      explain: 'JavaScript is used for websites, browser games, phone and desktop apps, servers (Node.js) and robots and gadgets.'
    },
    {
      q: 'What is the **back end** of an app?',
      options: ['The hidden part on a server that stores and checks data', 'The last line of the code', 'The buttons you click', 'The back of your phone'],
      answer: 0,
      hint: 'Think of the kitchen in a restaurant.',
      explain: 'The back end runs on a server, out of sight, doing jobs like storing data and checking passwords.'
    },
    {
      q: 'What did Node.js make possible when it arrived in 2009?',
      options: ['Playing music in a browser', 'Running JavaScript outside the browser, e.g. on servers', 'Making Java faster', 'Drawing pictures on paper'],
      answer: 1,
      hint: 'Before 2009, JavaScript mostly lived inside browsers.',
      explain: 'Node.js lets JavaScript run outside the browser, so it can power servers and tools on your computer.'
    },
    {
      q: 'Which code editor, used in this course, is itself built with JavaScript (using Electron)?',
      options: ['Microsoft Word', 'Paint', 'Calculator', 'VS Code'],
      answer: 3,
      hint: 'Its name has the word "Code" in it.',
      explain: 'VS Code is built with web technology using Electron, which means JavaScript powers it.'
    },
    {
      q: 'What does this show?',
      code: `console.log("Apps:", 2 + 3);`,
      options: ['Apps: 2 + 3', 'Apps: 5', 'Apps:5', 'Apps: 23'],
      answer: 1,
      hint: 'JavaScript works out the sum first, then shows it after a space.',
      explain: 'JavaScript calculates `2 + 3` = 5, and the comma puts a space between the text and the number: `Apps: 5`.'
    }
  ],
  flashcards: [
    { front: 'Name six places JavaScript is used.', back: 'Websites, browser games, phone apps, desktop apps, servers and robots or gadgets.' },
    { front: 'What is the front end?', back: 'The part of an app or website you see and click.' },
    { front: 'What is the back end?', back: 'The hidden part on a server that stores and checks data.' },
    { front: 'What is Node.js?', back: 'A tool (2009) that lets JavaScript run outside the browser, e.g. on servers.' }
  ],
  summary: [
    'JavaScript is used in **websites**, **browser games**, **phone apps**, **desktop apps**, on **servers** and in **robots and gadgets**.',
    'The **front end** is what you see and click; the **back end** runs on a server, storing and checking data.',
    '**Node.js** (2009) lets JavaScript run outside the browser, so one language can power both halves of an app.',
    'Tools like **Electron** and **React Native** let JavaScript build desktop and phone apps — VS Code is one of them.',
    'To show a list in the console, use one `console.log` statement per line.'
  ]
});
