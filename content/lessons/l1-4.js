JSA.lesson({
  id: 'l1-4',
  title: 'How Websites Work',
  objectives: [
    'Explain what a browser, a server and a URL are.',
    'Name the three main parts of a web address: protocol, domain name and path.',
    'Describe the request and response "conversation" that happens when you visit a web page.',
    'Explain that HTML, CSS and JavaScript files are downloaded and then run by your browser, on your own device.'
  ],
  explanation: [
    'Every website lives on a **server**: a computer that is always switched on and connected to the internet. Its job is to *serve* — to send files to anyone who asks for them.',
    'Your **browser** (Chrome, Edge, Firefox, Safari) is the app that asks for those files and turns them into the page you see. Your device — the laptop, tablet or phone you are using — is called the **client**, because it is the "customer" asking for things.',
    'Every web page has an address called a **URL**, for example `https://www.example.com/games/snake.html`. It has three main parts:\n- `https://` is the **protocol**: the rules the browser and server use to talk. The "s" stands for **secure** — the conversation is scrambled (encrypted) so nobody can snoop on it, and you usually see a padlock icon.\n- `www.example.com` is the **domain name**: which server to ask.\n- `/games/snake.html` is the **path**: which file on that server you want.',
    'Computers actually find each other using number addresses called **IP addresses** (like `203.0.113.7`). Names are easier for humans to remember, so a system called **DNS** (Domain Name System) works like your contacts list: you look up a name and get back the number.',
    'Next, your browser sends the server a **request**: "Please send me `/games/snake.html`." The server sends back a **response**: the file, plus a **status code** that says how it went. **200** means "OK, here it is". **404** means "Not Found" — there is no file with that path.',
    'The first file is usually an **HTML** file. As the browser reads it, it finds links to more files it needs — a **CSS** file for the style, **JavaScript** files for the behaviour, plus pictures and sounds — and it sends a new request for each one.',
    'Finally the browser builds the page you see (this is called **rendering**). Its JavaScript engine runs the JavaScript. Here is the important bit: the JavaScript in a web page is **downloaded to your device and runs inside your browser**, not on the server far away. That is why the JavaScript you write can react instantly when you click.',
    'All of this — the DNS lookup, the requests, the responses and the rendering — usually happens in **less than a second**!'
  ],
  keyTerms: [
    { term: 'server', meaning: 'A computer, always on and connected to the internet, that stores websites and sends their files to anyone who asks.' },
    { term: 'client', meaning: 'The device (and browser) asking a server for something — your laptop, tablet or phone.' },
    { term: 'URL', meaning: 'A web address, such as `https://www.example.com/games/snake.html`.' },
    { term: 'domain name', meaning: 'The name part of a URL that says which server to ask, e.g. `www.example.com`.' },
    { term: 'DNS', meaning: 'Domain Name System: the internet\'s "contacts list" that turns domain names into IP addresses.' },
    { term: 'request', meaning: 'A message from the browser to a server asking for a file.' },
    { term: 'response', meaning: 'The server\'s reply: the file (if it exists) plus a status code such as 200 or 404.' },
    { term: 'status code', meaning: 'A number in a response that says how the request went: 200 = OK, 404 = Not Found.' }
  ],
  realLife: {
    emoji: '🍽️',
    title: 'Ordering at a restaurant',
    text: 'Visiting a website is like eating at a restaurant. You (the **browser**) read the menu and tell the waiter exactly which dish you want — that is your **request**, and the dish name is like the **URL**. The kitchen (the **server**) is hidden away at the back. It prepares the dish and the waiter carries it to your table — that is the **response**. If you ask for something that is not on the menu, the waiter comes back and says "Sorry, we don\'t have that" — that is a **404 Not Found**! And notice: you eat the meal at *your* table, not in the kitchen. JavaScript is the same — it is sent to your device and runs there.'
  },
  visual: [
    {
      type: 'flow',
      caption: 'What happens when you visit a web page',
      nodes: [
        { kind: 'start', text: 'You type a URL and press Enter' },
        { kind: 'process', text: 'DNS turns the domain name into the server\'s IP address' },
        { kind: 'io', text: 'Browser sends a request: "Please send /games/snake.html"' },
        { kind: 'io', text: 'Server sends a response: 200 OK + the HTML file' },
        { kind: 'process', text: 'Browser reads the HTML and requests the CSS and JavaScript files' },
        { kind: 'end', text: 'Browser draws the page and runs the JavaScript' }
      ]
    },
    {
      type: 'timeline',
      caption: 'A page load, step by step (the times are just a typical example — real ones vary)',
      events: [
        { label: '0 ms', text: 'You press Enter on `https://www.example.com/games/snake.html`.' },
        { label: '20 ms', text: 'DNS finds the server\'s IP address.' },
        { label: '60 ms', text: 'The browser sends its request to the server.' },
        { label: '120 ms', text: 'The server responds: **200 OK** and `snake.html`.' },
        { label: '150 ms', text: 'The browser reads the HTML and asks for `style.css` and `snake.js`.' },
        { label: '250 ms', text: 'The CSS and JavaScript files arrive.' },
        { label: '300 ms', text: 'The page appears and the JavaScript starts running. Game on!' }
      ]
    },
    {
      type: 'table',
      caption: 'The parts of a URL',
      headers: ['Part', 'Example', 'What it means'],
      rows: [
        ['Protocol', 'https://', 'The rules for the conversation (the "s" means secure)'],
        ['Domain name', 'www.example.com', 'Which server to ask'],
        ['Path', '/games/snake.html', 'Which file on that server']
      ]
    }
  ],
  syntax: {
    code: 'console.log("https://www.example.com/games/snake.html");',
    notes: [
      '`https://` — the **protocol** (secure web rules).',
      '`www.example.com` — the **domain name** (which server).',
      '`/games/snake.html` — the **path** (which file on the server).',
      'In JavaScript, a URL is just text, so it must go inside quotes when you show it with `console.log`.'
    ]
  },
  example: {
    title: 'Acting out a website visit',
    code: `console.log("You: type www.example.com/games/snake.html and press Enter");
console.log("Browser: Where is www.example.com? Asking DNS...");
console.log("DNS: That server lives at 203.0.113.7");
console.log("Browser: Hello server! Please send /games/snake.html");
console.log("Server: 200 OK - here is snake.html");
console.log("Browser: This page also needs style.css and snake.js. Requesting them...");
console.log("Server: 200 OK - here they are");
console.log("Files downloaded:", 1 + 2);
console.log("Browser: Drawing the page and running the JavaScript. Game on!");`,
    output: `You: type www.example.com/games/snake.html and press Enter
Browser: Where is www.example.com? Asking DNS...
DNS: That server lives at 203.0.113.7
Browser: Hello server! Please send /games/snake.html
Server: 200 OK - here is snake.html
Browser: This page also needs style.css and snake.js. Requesting them...
Server: 200 OK - here they are
Files downloaded: 3
Browser: Drawing the page and running the JavaScript. Game on!`
  },
  lineByLine: [
    { code: 'console.log("Browser: Where is www.example.com? Asking DNS...");', explain: 'Before the browser can talk to the server, it needs the server\'s number address. It asks **DNS**, the internet\'s contacts list.' },
    { code: 'console.log("DNS: That server lives at 203.0.113.7");', explain: 'DNS answers with an **IP address**. (This one is a pretend address that is reserved for examples like ours.)' },
    { code: 'console.log("Browser: Hello server! Please send /games/snake.html");', explain: 'The **request**. The browser asks for the file at the **path** `/games/snake.html`.' },
    { code: 'console.log("Server: 200 OK - here is snake.html");', explain: 'The **response**. Status code **200** means everything went well and the file is on its way.' },
    { code: 'console.log("Browser: This page also needs style.css and snake.js. Requesting them...");', explain: 'While reading the HTML, the browser finds links to a CSS file and a JavaScript file, so it sends more requests.' },
    { code: 'console.log("Files downloaded:", 1 + 2);', explain: 'JavaScript works out `1 + 2` (one HTML file plus two more files) and shows `Files downloaded: 3`. Text in quotes is shown as it is; the sum without quotes is calculated.' },
    { code: 'console.log("Browser: Drawing the page and running the JavaScript. Game on!");', explain: 'Last of all, the browser **renders** the page and runs `snake.js` — on *your* device.' }
  ],
  mistakes: [
    {
      title: 'Thinking the page\'s JavaScript runs on the server',
      wrong: `console.log("The game's JavaScript runs on the server, far away");`,
      right: `console.log("The browser downloads the JavaScript and runs it on my device");`,
      why: 'This code runs fine, but the **fact** is wrong. The JavaScript files in a web page are downloaded and run by **your browser**. (Servers can run their own JavaScript using Node.js, but that is separate code that stays on the server.)'
    },
    {
      title: 'Thinking websites are stored inside your browser',
      wrong: `console.log("The website lives inside my browser");`,
      right: `console.log("The website lives on a server. My browser asks for a copy.");`,
      why: 'Websites are stored on **servers**. Each time you visit, your browser requests the files and gets a copy (browsers can keep copies for a while to load faster, but the original lives on the server).'
    },
    {
      title: 'Forgetting the quotes around a URL',
      wrong: `console.log(https://www.example.com);`,
      right: `console.log("https://www.example.com");`,
      why: 'A URL is text, so it needs quotes. Without them, JavaScript tries to read it as code. Worse, `//` has a special meaning in JavaScript (it starts a note that the computer ignores), so it gets very confused and shows a `SyntaxError`.'
    }
  ],
  teacher: {
    overview: 'Students should leave able to describe the **request/response conversation** between a browser (client) and a server, name the parts of a URL, and know that HTML, CSS and JavaScript are **downloaded** and the JavaScript **runs in the browser on their device**. The "aha": a web page is not "on the internet" like a TV channel — it is a set of files that your browser fetches and then puts together.',
    script: [
      'Ask: "When you type a web address and press Enter, where does the page come from?" Collect their guesses without correcting yet.',
      'Role-play: one student is the Browser, the other is the Server (or you are). The Browser writes a request on a slip of paper: "Please send /games/snake.html". The Server hands back a paper "file" labelled `snake.html` with "200 OK" written on it.',
      'Inside that paper file, write: "I also need style.css and snake.js". The Browser must send two more requests. Hand back those papers too. Say: "Now the browser has all three files — it can build the page."',
      'Ask for a page that does not exist ("Please send /unicorns.html"). The Server replies "404 Not Found". Ask: "Have you ever seen a 404 page?"',
      'Show the URL table. Write a real-looking URL on paper and let them circle the protocol, domain name and path in different colours.',
      'Explain DNS with a phone contacts list: you tap a name, the phone uses the number.',
      'Run the example in the playground. Point at the `1 + 2` line and ask why it shows 3 rather than "1 + 2". (No quotes, so JavaScript calculates it.)',
      'Practice questions and mini quiz. Finish by asking each student to retell the story of a page load in five steps.'
    ],
    questionsToAsk: [
      'What is a server? (A computer, always on and connected to the internet, that stores websites and sends files to people who ask.)',
      'In `https://www.example.com/pets/cats.html`, what is the path? (`/pets/cats.html`)',
      'What does status code 404 mean? (Not Found — the server has no file at that path.)',
      'Where does a web page\'s JavaScript run? (In your browser, on your own device.)',
      'Why do we need DNS? (To turn an easy-to-remember name into the number address computers use.)'
    ],
    watchFor: [
      'Thinking websites are "inside" the browser or the Wi-Fi router.',
      'Believing the page\'s JavaScript runs on the server.',
      'Mixing up the domain name and the path. Use colours to separate the URL parts.'
    ],
    explorerTips: 'Stick with the restaurant and paper role-play. Do the role-play twice, swapping roles. Draw the flow as a comic strip with four boxes: type the address → ask the server → get the files → see the page. Skip the timeline and DNS details if it is too much at once.',
    challengerTips: 'Discuss caching (the challenger practice question) and HTTPS encryption. Ask them to open a real website, open DevTools (F12) and look at the Network tab to see every request and status code — the count is often surprisingly large. Ask: "Why might a page with 80 requests load slowly?"'
  },
  explorer: {
    analogy: 'Think of a **library with a helpful librarian**.\n\n- The **URL** is like the book\'s exact shelf label: which library (domain name) and which shelf and book (path).\n- You hand the librarian a slip asking for the book — that is the **request**.\n- The librarian brings you a **copy** of the book — that is the **response**.\n- If there is no such book, the librarian says "Not found!" — that is a **404**.\n- You read the book at **your own desk** — just like JavaScript runs on **your own device**.'
  },
  challenger: {
    deeper: '**Why do pages often load faster the second time?** Browsers keep copies of files they have downloaded recently. This is called **caching** (the store of copies is the **cache**). Next time, if the server says the file has not changed — or the file is still fresh enough — the browser uses its saved copy instead of downloading it again.\n\n**What does the "s" in HTTPS really do?** The browser and server agree on a secret code and **encrypt** everything they send, so anyone listening in on the Wi-Fi sees only scrambled nonsense. That is why you should only type passwords on pages that use `https://`.\n\n**Status code families:** codes starting with **2** mean success (200 OK), **3** are redirects, such as "this page has moved — look over there",**4** mean *you* asked for something wrong (404 Not Found) and **5** mean the *server* had a problem (500 Internal Server Error).',
    code: `console.log("HTML files:", 1);
console.log("CSS files:", 2);
console.log("JavaScript files:", 3);
console.log("Pictures:", 10);
console.log("Total requests:", 1 + 2 + 3 + 10);`,
    output: `HTML files: 1
CSS files: 2
JavaScript files: 3
Pictures: 10
Total requests: 16`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'What is a **server**?',
      options: [
        'The screen you look at',
        'A computer, always on and connected to the internet, that stores websites and sends their files',
        'A type of web browser',
        'The cable that connects to your router'
      ],
      answer: 1,
      hints: ['In the restaurant story, it is the kitchen.'],
      solution: 'A **server** is a computer that stores websites and *serves* (sends) their files to any browser that asks.'
    },
    {
      id: 'p2', type: 'tf',
      q: 'True or false: the JavaScript in a web page runs inside your browser, on your own device.',
      answer: true,
      hints: ['Where did you eat the meal in the restaurant story?'],
      solution: '**True.** The browser downloads the JavaScript files and its engine runs them on your device. That is why web pages can react instantly to your clicks.'
    },
    {
      id: 'p3', type: 'mcq',
      q: 'In the URL `https://www.example.com/pets/cats.html`, which part is the **path**?',
      options: ['https://', 'www.example.com', '/pets/cats.html', '.com'],
      answer: 2,
      hints: ['The path says which file you want on that server. It comes after the domain name.'],
      solution: 'The path is `/pets/cats.html` — it tells the server which file you want. `https://` is the protocol and `www.example.com` is the domain name.'
    },
    {
      id: 'p4', type: 'predict',
      q: 'What will this program show?',
      code: `console.log("Browser: Please send /index.html");
console.log("Server: 200 OK");
console.log("Browser: Thanks!");`,
      answer: 'Browser: Please send /index.html\nServer: 200 OK\nBrowser: Thanks!',
      hints: ['Everything inside the quotes is shown exactly as typed.', 'Top to bottom.'],
      solution: 'Each statement shows its text on a new line, in order: the request, the response, then the thank-you.'
    },
    {
      id: 'p5', type: 'fill',
      q: 'A browser asked for a page that does not exist. Fill in the status code so the program shows `Page not found! Status code: 404`.',
      code: `console.log("Page not found! Status code:", ___);`,
      blanks: [['404']],
      output: 'Page not found! Status code: 404',
      hints: ['It is the famous "Not Found" number.', 'Numbers do not need quotes.'],
      solution: 'The "Not Found" status code is **404**: `console.log("Page not found! Status code:", 404);`.'
    },
    {
      id: 'p6', type: 'open',
      q: 'Explain what happens when you type a URL into your browser and press Enter. Use **at least four steps** and the words *request* and *response*.',
      hints: ['How does the browser find the server?', 'What does it do after the HTML arrives?'],
      solution: 'A good answer: (1) DNS turns the domain name into the server\'s IP address. (2) The browser sends a **request** to the server for the file in the path. (3) The server sends a **response** with a status code (such as 200 OK) and the HTML file. (4) The browser reads the HTML and sends more requests for the CSS, JavaScript and pictures. (5) The browser draws the page and runs the JavaScript on your device.'
    },
    {
      id: 'p7', type: 'mcq', track: 'explorer',
      q: 'In the restaurant story, which part is like the **server**?',
      options: ['The customer', 'The menu', 'The table', 'The kitchen'],
      answer: 3,
      hints: ['Which part is hidden away and prepares what you asked for?'],
      solution: 'The **kitchen** is like the server: it is out of sight and prepares and sends what you ask for. The customer is like the browser.'
    },
    {
      id: 'p8', type: 'code', track: 'explorer',
      q: 'Act out a tiny visit to a website. Write a program that shows these three lines:\n`Browser: Please send /home.html`\n`Server: 200 OK - here it is`\n`Browser: Showing the page!`',
      starter: '',
      solutionCode: `console.log("Browser: Please send /home.html");
console.log("Server: 200 OK - here it is");
console.log("Browser: Showing the page!");`,
      check: { output: 'Browser: Please send /home.html\nServer: 200 OK - here it is\nBrowser: Showing the page!' },
      hints: ['Three lines means three `console.log` statements.', 'Copy each line exactly into the quotes, including the colons and the dash.'],
      solution: 'Write three statements in order: the request, the response, then the browser showing the page.'
    },
    {
      id: 'p9', type: 'predict', track: 'challenger',
      q: 'A web page needs 1 HTML file, 2 CSS files, 3 JavaScript files and 4 pictures. Each file needs its own request. What does this show?',
      code: `console.log("Requests needed:", 1 + 2 + 3 + 4);`,
      answer: 'Requests needed: 10',
      hints: ['Add the numbers up before showing them.'],
      solution: 'JavaScript calculates `1 + 2 + 3 + 4` = **10**, so it shows `Requests needed: 10`. Real pages often need dozens of requests!'
    },
    {
      id: 'p10', type: 'open', track: 'challenger',
      q: 'You visit a website, close it, then open it again a minute later. The second visit loads much faster. Explain why.',
      hints: ['Does the browser need to download every file again?'],
      solution: 'Browsers **cache** (keep saved copies of) files they have recently downloaded, such as CSS, JavaScript and pictures. On the second visit, the browser can use its saved copies instead of requesting and downloading every file again, so fewer requests travel across the internet and the page appears faster.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Act out a full page load.** A page needs `index.html`, `style.css`, `game.js` and `sounds.js`. Write a program that shows exactly these lines, in this order. The last line must **calculate** the total with `+` (one HTML file plus three more), not just type the answer.\n\n`Browser: Please send index.html`\n`Server: 200 OK - sending index.html`\n`Browser: I also need style.css, game.js and sounds.js`\n`Server: 200 OK - sending 3 more files`\n`Total files: 4`',
    starter: '// Request, response, request, response, then the total\n',
    solutionCode: `console.log("Browser: Please send index.html");
console.log("Server: 200 OK - sending index.html");
console.log("Browser: I also need style.css, game.js and sounds.js");
console.log("Server: 200 OK - sending 3 more files");
console.log("Total files:", 1 + 3);`,
    check: { output: 'Browser: Please send index.html\nServer: 200 OK - sending index.html\nBrowser: I also need style.css, game.js and sounds.js\nServer: 200 OK - sending 3 more files\nTotal files: 4' },
    hints: [
      'The conversation always takes turns: the browser requests, then the server responds.',
      'For the last line, put the text in quotes, then a comma, then the sum **without** quotes.',
      'Try `console.log("Total files:", 1 + 3);` and check it shows `Total files: 4`.'
    ],
    solution: 'Four statements act out the two request/response pairs. The final statement, `console.log("Total files:", 1 + 3);`, lets JavaScript calculate the total: the text is shown as typed, and `1 + 3` is worked out to 4. If you had written `"Total files: 1 + 3"` in quotes, it would have shown the sum instead of the answer.'
  },
  quiz: [
    {
      q: 'What is a browser\'s job?',
      options: ['To store every website in the world', 'To ask servers for files and turn them into the page you see', 'To make the internet faster', 'To write JavaScript for you'],
      answer: 1,
      hint: 'In the restaurant, it is the customer who orders.',
      explain: 'The browser sends requests, receives the files and builds (renders) the page — and runs its JavaScript.'
    },
    {
      q: 'What does status code **404** mean?',
      options: ['OK', 'The page is loading', 'Not Found', 'The server is very fast'],
      answer: 2,
      hint: 'You see it when you mistype a web address.',
      explain: '404 means "Not Found": the server has no file at that path.'
    },
    {
      q: 'What does DNS do?',
      options: ['Turns domain names into IP addresses', 'Draws the page', 'Runs JavaScript', 'Stores passwords'],
      answer: 0,
      hint: 'Think of a contacts list on a phone.',
      explain: 'DNS (Domain Name System) looks up a domain name and finds the matching IP address.'
    },
    {
      q: 'After the browser receives the HTML file, what does it usually do next?',
      options: ['Shuts down', 'Deletes the HTML', 'Sends the HTML back to the server', 'Requests the CSS, JavaScript and picture files the HTML needs'],
      answer: 3,
      hint: 'The HTML contains links to other files.',
      explain: 'The HTML tells the browser which other files the page needs, so it sends a request for each one.'
    },
    {
      q: 'Which part of `https://www.example.com/music/songs.html` is the **domain name**?',
      options: ['https://', 'www.example.com', '/music/songs.html', 'songs.html'],
      answer: 1,
      hint: 'It tells the browser which server to ask.',
      explain: '`www.example.com` is the domain name. `https://` is the protocol and `/music/songs.html` is the path.'
    }
  ],
  flashcards: [
    { front: 'What is a server?', back: 'A computer, always on, that stores websites and sends their files to browsers that ask.' },
    { front: 'Name the three main parts of a URL.', back: 'Protocol (`https://`), domain name (`www.example.com`), path (`/games/snake.html`).' },
    { front: 'What do status codes 200 and 404 mean?', back: '200 = OK, here it is. 404 = Not Found.' },
    { front: 'Where does a web page\'s JavaScript run?', back: 'In your browser, on your own device — after being downloaded from the server.' },
    { front: 'What does DNS do?', back: 'It turns a domain name into the server\'s IP address, like a contacts list.' }
  ],
  summary: [
    'Websites live on **servers**. Your **browser** (the client) asks for their files.',
    'A **URL** has a **protocol** (`https://`), a **domain name** (which server) and a **path** (which file).',
    '**DNS** turns the domain name into an IP address so the browser can find the server.',
    'The browser sends a **request**; the server sends a **response** with a status code (200 OK, 404 Not Found) and the file.',
    'The browser downloads the HTML, then the CSS and JavaScript, builds the page and **runs the JavaScript on your device**.'
  ]
});
