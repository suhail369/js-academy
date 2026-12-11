JSA.lesson({
  id: 'l8-5',
  title: 'Changing Text',
  objectives: [
    'Read the text of an element with `textContent` and remember that it is always a string.',
    'Change what the page says with `textContent`, joining text and numbers with `+`.',
    'Explain the difference between `textContent` and `innerHTML`, and why `textContent` is safer for text typed by users.',
    'Keep a counter in a variable and update the page from it inside a function.'
  ],
  explanation: [
    'Almost every interactive page shows text that changes: scores, messages, counters, names. In this lesson you will master the two properties that change what an element says: **`textContent`** and **`innerHTML`**.',
    '`textContent` is the plain text inside an element. You met it in Lesson 8.3. You can **read** it (`console.log(title.textContent);`) or **set** it (`title.textContent = "Hello!";`). Whatever you set is shown **exactly** as written — if your text contains `<b>`, the page literally shows the characters `<b>`.',
    'Reading `textContent` always gives you a **string**, even if it looks like a number. If a span shows `5`, then `span.textContent` is the text `"5"`. So `span.textContent + 1` gives `"51"`, not `6`! To do maths with it, convert it first with `Number()` (Lesson 2.10).',
    'A cleaner way to handle numbers is to keep the **real value in a variable** and only use the page for showing it. For example: `meals = meals + 1;` then `mealsText.textContent = meals;`. The variable is the true count; the page is just the display. Put those lines in a **function** and you can update the page whenever you like by calling it.',
    'Setting `textContent` **replaces everything** inside the element — including any child elements. If a paragraph contains a `<span>`, setting the paragraph\'s `textContent` wipes the span away. Change the smallest element that holds the text you want.',
    '`innerHTML` is different: it reads and writes the **HTML** inside an element. Tags you put in are turned into real elements. `box.innerHTML = "<b>Yum!</b>";` makes the word **Yum!** appear in bold.',
    'So why not always use `innerHTML`? Because it is **risky with text from users**. If someone types a name like `<h1>HACKED</h1>` and you show it with `innerHTML`, the browser obeys their tags — and sneakier code could do real harm. The rule:\n- `textContent` for **text**, especially anything a user typed.\n- `innerHTML` only for HTML **you** wrote yourself.'
  ],
  keyTerms: [
    { term: 'textContent', meaning: 'The plain text inside an element. Setting it shows the text exactly as written (tags are not turned into HTML).' },
    { term: 'innerHTML', meaning: 'The HTML inside an element. Setting it turns any tags into real elements.' },
    { term: 'counter', meaning: 'A variable that keeps count of something, such as meals or points, usually increased by 1 at a time.' },
    { term: 'overwrite', meaning: 'Replace what was there before. Setting `textContent` or `innerHTML` overwrites everything inside the element.' },
    { term: 'user input', meaning: 'Anything a person using the page types or chooses. Always treat it as plain text with `textContent`.' }
  ],
  realLife: {
    emoji: '🖍️',
    title: 'The café chalkboard',
    text: 'A café has a chalkboard where customers can leave messages. With **`textContent`**, the waiter copies each message **letter for letter** — if Leo writes "make this BIG", the board just says *make this BIG*. With **`innerHTML`**, the waiter treats every message as **instructions** — so if a prankster writes `<big>FREE CAKE FOR EVERYONE</big>`, the waiter obeys and paints it in giant letters! That is fine when the café manager writes the instructions, but you would never let strangers do it. Copy strangers\' words with `textContent`.'
  },
  visual: [
    {
      type: 'compare',
      caption: 'Setting the same string, `"<b>Yum!</b>"`, two different ways',
      columns: [
        { title: 'textContent', emoji: '📝', points: ['Shows the text exactly: `<b>Yum!</b>`', 'Tags are NOT turned into HTML', 'Safe for anything a user typed', 'Use it for most text changes'] },
        { title: 'innerHTML', emoji: '🧱', points: ['Shows **Yum!** in bold', 'Tags ARE turned into real elements', 'Risky with user text', 'Use it only for HTML you wrote yourself'] }
      ]
    },
    {
      type: 'table',
      caption: 'Tracing the pet feeder: the variable is the truth, the page is the display',
      headers: ['Code', '`meals` variable', 'Page shows'],
      rows: [
        ['`let meals = 0;`', '0', 'Meals today: 0'],
        ['`feed("🦴 bone");`', '1', 'Meals today: 1'],
        ['`feed("🥕 carrot");`', '2', 'Meals today: 2'],
        ['`feed("🧀 cheese");`', '3', 'Meals today: 3']
      ]
    }
  ],
  syntax: {
    code: 'console.log(element.textContent);          // read the text (always a string)\nelement.textContent = "New text";          // replace the text\nelement.textContent = "Score: " + score;   // join text and a number\n\nelement.innerHTML = "<b>Bold!</b>";         // replace the HTML inside (only for HTML you wrote)',
    notes: [
      '`textContent` is always a **string**. Use `Number()` before doing maths with it.',
      'Setting `textContent` or `innerHTML` **replaces everything** inside the element, including child elements.',
      'Use `textContent` for text — always for text typed by users. Use `innerHTML` only for HTML you wrote yourself.',
      'Keep numbers in variables, then copy them onto the page: `countText.textContent = count;`.'
    ]
  },
  example: {
    title: 'Feeding Biscuit the dog',
    html: `<div class="pet-card">
  <div class="pet">🐶</div>
  <h2 id="pet-name">Biscuit</h2>
  <p id="mood">Biscuit is hungry...</p>
  <p>Meals today: <span id="meals">0</span></p>
  <p id="last-snack">No snacks yet</p>
</div>`,
    css: `body { font-family: sans-serif; background: #fff7e6; padding: 16px; }
.pet-card { background: white; border-radius: 16px; padding: 16px; width: 260px; text-align: center; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
.pet { font-size: 64px; }
#meals { font-weight: bold; color: #e76f51; font-size: 20px; }`,
    code: `const petName = document.getElementById("pet-name");
const mood = document.getElementById("mood");
const mealsText = document.getElementById("meals");
const lastSnack = document.getElementById("last-snack");

let meals = 0;

function feed(snack) {
  meals = meals + 1;
  mealsText.textContent = meals;
  lastSnack.innerHTML = "Last snack: <strong>" + snack + "</strong>";
  mood.textContent = petName.textContent + " is happy! 😋";
}

feed("🦴 bone");
feed("🥕 carrot");
feed("🧀 cheese");

console.log("Meals:", mealsText.textContent);
console.log(typeof mealsText.textContent);
console.log(mood.textContent);`,
    output: `On the page, "Meals today" changes from 0 to 3, the mood line changes to "Biscuit is happy! 😋" and the last line says "Last snack: 🧀 cheese" with the snack in bold. (The three feeds happen so fast you only see the final result.) The console shows:
Meals: 3
string
Biscuit is happy! 😋`,
    dom: true
  },
  lineByLine: [
    { code: 'let meals = 0;', explain: 'The **real** count lives in a variable. We use `let` because it will change.' },
    { code: 'function feed(snack) {', explain: 'A function holds all the steps for one feed, so we can repeat them just by calling `feed(...)`. The parameter `snack` is the food we give.' },
    { code: 'meals = meals + 1;', explain: 'Add one to the counter variable.' },
    { code: 'mealsText.textContent = meals;', explain: 'Copy the number onto the page. The span now shows the new count. (The number is turned into text automatically.)' },
    { code: 'lastSnack.innerHTML = "Last snack: <strong>" + snack + "</strong>";', explain: 'We **want** real HTML here (a bold `<strong>` tag), and we wrote it ourselves, so `innerHTML` is fine. The snack name is joined into the middle with `+`.' },
    { code: 'mood.textContent = petName.textContent + " is happy! 😋";', explain: 'Read the pet\'s name from the page and join it with more text. Reading and writing text in one line!' },
    { code: 'console.log(typeof mealsText.textContent);', explain: 'Proof that text read from the page is always a string, even though it shows the number 3.' }
  ],
  mistakes: [
    {
      title: 'Doing maths with text from the page',
      wrong: `// <span id="coins">5</span>
const coins = document.getElementById("coins");
coins.textContent = coins.textContent + 1;   // shows 51!`,
      right: `// <span id="coins">5</span>
const coins = document.getElementById("coins");
coins.textContent = Number(coins.textContent) + 1;   // shows 6`,
      why: '`textContent` is always a string, so `"5" + 1` **joins** them into `"51"`. Convert with `Number()` first — or, even better, keep the count in a variable and just display it.'
    },
    {
      title: 'Showing user text with innerHTML',
      wrong: `const nickname = "<h1>I RULE</h1>";   // typed by a user
welcome.innerHTML = "Hi, " + nickname;`,
      right: `const nickname = "<h1>I RULE</h1>";   // typed by a user
welcome.textContent = "Hi, " + nickname;`,
      why: 'With `innerHTML`, the user\'s tags become real HTML — here a giant heading — and sneakier tags could do real damage. `textContent` shows their text exactly as typed, tags and all, so it can never change your page\'s structure.'
    },
    {
      title: 'Wiping out a child element by accident',
      wrong: `// <p id="info">Lives: <span id="lives">3</span></p>
const info = document.getElementById("info");
info.textContent = "Lives: 2";
// The <span id="lives"> is gone now!`,
      right: `// <p id="info">Lives: <span id="lives">3</span></p>
const lives = document.getElementById("lives");
lives.textContent = 2;`,
      why: 'Setting `textContent` replaces **everything** inside an element, child elements too. After the wrong version, `getElementById("lives")` returns `null`. Change the smallest element — the span — instead.'
    },
    {
      title: 'Misspelling textContent',
      wrong: `title.textcontent = "Welcome!";`,
      right: `title.textContent = "Welcome!";`,
      why: 'There is no error, which makes this sneaky — JavaScript just creates a new, useless property called `textcontent` and the page does not change. It must be `textContent` with a capital C.'
    }
  ],
  teacher: {
    overview: 'Two big ideas: (1) **text from the page is always a string**, so keep real numbers in variables and use the page only as a display; (2) **`textContent` for text, `innerHTML` only for your own HTML**. The counter-in-a-function pattern from this lesson ("change the variable, then update the page") is the heart of every interactive app in the rest of the course.',
    script: [
      'Draw a whiteboard "scoreboard" and a notebook. Say: "The notebook is the variable — the true score. The whiteboard is the page — it just shows what the notebook says." Update the notebook first, then copy to the board.',
      'Open the example and run it. Ask: "Why does the page say 3 already?" (The three `feed` calls run instantly — we will add buttons in Lesson 8.9.)',
      'Show the `"5" + 1` bug in the console. Ask them to explain the `51`. Fix it with `Number()`.',
      'Act out the café chalkboard: write a message containing `<big>` and have one student be the "textContent waiter" (copies it exactly) and another the "innerHTML waiter" (obeys it).',
      'Show: change `mood.textContent` to `mood.innerHTML` and set it to `"<em>Sleepy</em> 😴"`. Then switch back to `textContent` and see the tags appear as characters.',
      'Demonstrate the wiped-span mistake: set the paragraph\'s `textContent` and then try to grab the span — `null`.',
      'Let them add a fourth snack and a new line that shows "Biscuit has eaten 4 meals" using `+`.',
      'Practice and quiz. Ask: "When is it OK to use innerHTML?" (Only for HTML you wrote yourself.)'
    ],
    questionsToAsk: [
      'What type of value does `textContent` give you? (Always a string.)',
      'What is `"5" + 1` in JavaScript? (`"51"`.)',
      'What is the difference between setting `textContent` and `innerHTML` to `"<b>Hi</b>"`? (textContent shows the tags as text; innerHTML makes **Hi** bold.)',
      'Why use `textContent` for a name a user typed? (So their text can never turn into HTML on our page.)'
    ],
    watchFor: [
      'Doing arithmetic directly on `textContent` and getting joined strings.',
      'Using `innerHTML` everywhere because "it does more".',
      'Setting a parent\'s text and destroying a child element they still need.',
      'Misspelling `textContent` (no error, nothing happens).'
    ],
    explorerTips: 'Stick to `textContent` for most of the lesson and only demo `innerHTML` with the bold example. Use the notebook/whiteboard pair physically every time a counter changes. Practise reading text before changing it.',
    challengerTips: 'Show `+=` with text (`el.textContent += "!"`) and discuss why `innerHTML` with user text is a real security problem (it is called cross-site scripting). The challenge asks them to read numbers from the page, convert them, and update several elements from one function.'
  },
  explorer: {
    analogy: 'Think of a **name badge with a clear plastic pocket**. `textContent` is the card inside the pocket. To change the badge, you pull the old card out and slide a new card in — the old words are gone completely.\n\nIf the badge says **5** and you want 6, you cannot just stick a "1" next to it (that makes "51"!). You have to **work out** the new number first (5 + 1 = 6) and then write a fresh card. That is why we keep the number in a variable and do the maths there.'
  },
  challenger: {
    deeper: '**`+=` works with text too:** `el.textContent += " 🎉";` means `el.textContent = el.textContent + " 🎉";`.\n\n**textContent vs innerText:** you may see `innerText` online. It is similar, but it only includes text that is actually visible (it checks the CSS), which makes it slower. `textContent` is the usual choice.\n\n**Why innerHTML with user text is dangerous:** attackers can type HTML that runs their own code on your page — a real attack called **cross-site scripting (XSS)**. Professional developers treat every piece of user text as plain text unless they have a very good reason.\n\nTry this on the pet page from the example:',
    code: `const mood = document.getElementById("mood");
mood.textContent += " 🎉";
console.log(mood.textContent);

mood.innerHTML = "<em>Sleepy</em> 😴";
console.log(mood.textContent);
console.log(mood.innerHTML);`,
    output: `Biscuit is hungry... 🎉
Sleepy 😴
<em>Sleepy</em> 😴`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'A user types their nickname into your page. Which property should you use to show it?',
      options: ['`innerHTML`', '`textContent`', '`nodeName`', '`className`'],
      answer: 1,
      hints: ['Think about the café chalkboard and the prankster.'],
      solution: '`textContent` shows the text exactly as typed, so any tags the user typed stay harmless text. `innerHTML` would turn their tags into real HTML.'
    },
    {
      id: 'p2', type: 'predict', dom: true,
      q: 'The page has `<span id="coins">5</span>`. What does this print?',
      html: `<span id="coins">5</span>`,
      code: `const coins = document.getElementById("coins");
console.log(coins.textContent + 1);`,
      options: ['6', '51', 'NaN', 'An error'],
      answer: 1,
      hints: ['What type of value is `textContent` — a number or a string?', 'What does `+` do when one side is a string?'],
      solution: 'It prints **51**. `textContent` is the string `"5"`, and `+` with a string **joins** instead of adding. Use `Number(coins.textContent) + 1` to get 6.'
    },
    {
      id: 'p3', type: 'tf',
      q: 'True or false: `box.textContent = "<b>Wow</b>";` makes the word **Wow** appear in bold.',
      answer: false,
      hints: ['Which property turns tags into real HTML?'],
      solution: '**False.** `textContent` shows the text exactly as written, so the page shows the characters `<b>Wow</b>`. To make it bold you would need `innerHTML` (fine here, because you wrote the HTML yourself).'
    },
    {
      id: 'p4', type: 'fill', dom: true,
      q: 'Fill in the blank to show the number of stars on the page using the safe text property.',
      html: `<p>Stars collected: <span id="stars">0</span></p>`,
      code: `let stars = 0;
const starsText = document.getElementById("stars");

stars = stars + 1;
starsText.___ = stars;
console.log(starsText.textContent);`,
      blanks: [['textContent']],
      output: '1',
      hints: ['It is the same property you use to read the text.'],
      solution: '`starsText.textContent = stars;` copies the variable onto the page. The span now shows **1**.'
    },
    {
      id: 'p5', type: 'error', dom: true,
      q: 'Amir wants to add 10 points to the number on the page, which starts at `0`. Instead of `10`, the page shows `010`. What is wrong?',
      html: `<p>Points: <span id="points">0</span></p>`,
      code: `const points = document.getElementById("points");
points.textContent = points.textContent + 10;
console.log(points.textContent);`,
      options: [
        '`textContent` is a string, so `+` joins `"0"` and `10` instead of adding.',
        'You cannot add numbers to an element.',
        'He should use `innerHTML` instead.',
        'The id should be `#points`.'
      ],
      answer: 0,
      solutionCode: `const points = document.getElementById("points");
points.textContent = Number(points.textContent) + 10;
console.log(points.textContent);`,
      output: '10',
      hints: ['What type is `points.textContent`?', 'Which function from Level 2 turns a string into a number?'],
      solution: '`textContent` is always a string, so `"0" + 10` joins to `"010"`. Wrap it in `Number()` first: `Number(points.textContent) + 10` is 10.'
    },
    {
      id: 'p6', type: 'code', dom: true,
      q: '**Reading tracker.** Finish the function `readPages(amount)`. It should add `amount` to the `pages` variable, then make the paragraph say `Pages read: ` followed by the total.\n\nWrite the function only — the checker will call it for you.',
      html: `<h2>📚 Reading Tracker</h2>
<p id="pages">Pages read: 0</p>`,
      starter: 'let pages = 0;\nconst pagesText = document.getElementById("pages");\n\nfunction readPages(amount) {\n  // 1. Add amount to pages\n\n  // 2. Update the paragraph\n\n}\n',
      solutionCode: `let pages = 0;
const pagesText = document.getElementById("pages");

function readPages(amount) {
  pages = pages + amount;
  pagesText.textContent = "Pages read: " + pages;
}`,
      check: {
        tests: 'readPages(20);\nreadPages(25);\nconsole.log(document.getElementById("pages").textContent);',
        output: 'Pages read: 45'
      },
      hints: ['First update the variable: `pages = pages + amount;`', 'Then join the label and the number: `"Pages read: " + pages`.'],
      solution: 'The function adds to the `pages` variable (the true count), then copies it onto the page with `textContent`. After reading 20 and then 25 pages, the page shows **Pages read: 45**.'
    },
    {
      id: 'p7', type: 'code', dom: true,
      q: 'The variable `nickname` holds text that a user typed: `"<i>Sam</i>"`. Make the `welcome` paragraph show `Welcome, <i>Sam</i>!` **exactly as typed** — the tags must stay visible as text and must **not** turn into HTML.',
      html: `<p id="welcome">Welcome!</p>`,
      starter: 'const nickname = "<i>Sam</i>";\nconst welcome = document.getElementById("welcome");\n\n// Show: Welcome, <i>Sam</i>!\n',
      solutionCode: `const nickname = "<i>Sam</i>";
const welcome = document.getElementById("welcome");

welcome.textContent = "Welcome, " + nickname + "!";`,
      check: {
        tests: 'console.log(document.getElementById("welcome").textContent);\nconsole.log(document.querySelectorAll("#welcome i").length);',
        output: 'Welcome, <i>Sam</i>!\n0'
      },
      hints: ['Which property shows text exactly, without turning tags into elements?', 'Join three pieces with `+`: `"Welcome, "`, `nickname` and `"!"`.'],
      solution: '`welcome.textContent = "Welcome, " + nickname + "!";` shows the text exactly as typed. No real `<i>` element is created (the checker counts 0), so the user cannot change the structure of your page.'
    },
    {
      id: 'p8', type: 'mcq', track: 'explorer',
      q: 'The page has `<span id="age">7</span>`. What kind of value is `document.getElementById("age").textContent`?',
      options: ['The number 7', 'The string `"7"`', 'The span element', '`null`'],
      answer: 1,
      hints: ['Text on a page is always... text.'],
      solution: 'It is the **string** `"7"`. Everything read with `textContent` is a string, even if it looks like a number.'
    },
    {
      id: 'p9', type: 'code', track: 'explorer', dom: true,
      q: 'Change the text of the element with id `greeting` to `Good morning, Kofi! ☀️`.',
      html: `<h1 id="greeting">Hello!</h1>`,
      starter: '// Grab the greeting, then change its textContent\n',
      solutionCode: `const greeting = document.getElementById("greeting");
greeting.textContent = "Good morning, Kofi! ☀️";`,
      check: {
        tests: 'console.log(document.getElementById("greeting").textContent);',
        output: 'Good morning, Kofi! ☀️'
      },
      hints: ['Grab it with `getElementById("greeting")`.', 'Set its `textContent` to the new text in quotes.'],
      solution: 'Grab the heading with `getElementById`, then set `greeting.textContent = "Good morning, Kofi! ☀️";`. The old "Hello!" is replaced.'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger', dom: true,
      q: 'The page has an empty `<div id="box"></div>`. Think carefully about what each property does. What does this print?',
      html: `<div id="box"></div>`,
      code: `const box = document.getElementById("box");

box.innerHTML = "<b>Hi</b> there";
console.log(box.textContent);
console.log(box.children.length);

box.textContent = "<b>Hi</b> there";
console.log(box.children.length);`,
      answer: 'Hi there\n1\n0',
      hints: ['After `innerHTML`, the `<b>` is a real element. What text is inside the box?', 'After `textContent`, are there any real elements inside the box?'],
      solution: '`innerHTML` creates a real `<b>` element, so the text is **Hi there** and the box has **1** child element. Setting `textContent` replaces everything with plain text (the tags are just characters now), so there are **0** child elements.'
    },
    {
      id: 'p11', type: 'open', track: 'challenger',
      q: 'Tariq is building a class chat page. He shows each message with `chatBox.innerHTML = chatBox.innerHTML + message;`. Explain the danger and how he should fix it.',
      hints: ['Who writes the messages — Tariq, or other people?', 'What would happen if someone typed tags into a message?'],
      solution: 'The messages are typed by **other people**, so they are user input. With `innerHTML`, any tags in a message become real HTML — someone could add giant headings, hide the whole chat, or even sneak in code that runs on everyone\'s screen (a real attack called cross-site scripting). Tariq should put each message into the page as plain text using `textContent` (for example, give each message its own element and set its `textContent`), so tags are shown harmlessly as characters.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code', dom: true,
    q: '**Emoji reactions.** The page shows three reaction counters (`count-love`, `count-laugh`, `count-wow`) and a total.\n\nWrite a function `react(type)` where `type` is `"love"`, `"laugh"` or `"wow"`. It should:\n1. find the matching counter (hint: `"count-" + type`),\n2. read its number from the page, add 1, and put it back,\n3. update `total` to say `Total reactions: ` plus the sum of **all three** counters (read from the page).\n\nWrite the function only — the checker will call it.',
    html: `<div class="reactions">
  <span>❤️ <span id="count-love">0</span></span>
  <span>😂 <span id="count-laugh">0</span></span>
  <span>😮 <span id="count-wow">0</span></span>
</div>
<p id="total">Total reactions: 0</p>`,
    css: `.reactions { font-size: 24px; display: flex; gap: 16px; }`,
    starter: 'function react(type) {\n  // 1. Find the right counter element\n\n  // 2. Read it, add 1, write it back (remember Number!)\n\n  // 3. Add up all three counters and update the total\n\n}\n',
    solutionCode: `function react(type) {
  const counter = document.getElementById("count-" + type);
  counter.textContent = Number(counter.textContent) + 1;

  const love = Number(document.getElementById("count-love").textContent);
  const laugh = Number(document.getElementById("count-laugh").textContent);
  const wow = Number(document.getElementById("count-wow").textContent);

  document.getElementById("total").textContent = "Total reactions: " + (love + laugh + wow);
}`,
    check: {
      tests: 'react("love");\nreact("laugh");\nreact("love");\nreact("wow");\nconsole.log(document.getElementById("count-love").textContent);\nconsole.log(document.getElementById("count-laugh").textContent);\nconsole.log(document.getElementById("count-wow").textContent);\nconsole.log(document.getElementById("total").textContent);',
      output: '2\n1\n1\nTotal reactions: 4'
    },
    hints: [
      'Build the id with `+`: `document.getElementById("count-" + type)`.',
      'The counter text is a string — use `Number(counter.textContent) + 1`.',
      'For the total, read all three counters with `Number(...)`, add them, and put brackets around the sum: `"Total reactions: " + (love + laugh + wow)`. Without the brackets, `+` would join the numbers as text!'
    ],
    solution: 'The id is built from the type, so one function handles all three buttons. Each counter is converted with `Number()` before adding 1. For the total, the three numbers are added **inside brackets** first — otherwise `"Total reactions: " + 2 + 1 + 1` would join them into `"Total reactions: 211"`. After love, laugh, love, wow the page shows 2, 1, 1 and **Total reactions: 4**.'
  },
  quiz: [
    {
      q: 'Which property shows a string **exactly as written**, without turning tags into HTML?',
      options: ['`innerHTML`', '`className`', '`textContent`', '`nodeName`'],
      answer: 2,
      hint: 'Its name says it is about text.',
      explain: '`textContent` treats everything as plain text, so tags appear as characters.'
    },
    {
      q: 'The page has `<p id="lives">3</p>`. What does this print?',
      code: 'const lives = document.getElementById("lives");\nlives.textContent = 2;\nconsole.log(typeof lives.textContent);',
      options: ['number', 'string', 'undefined', 'object'],
      answer: 1,
      hint: 'Whatever you put in, the page stores it as text.',
      explain: 'Even though we set it to the number 2, `textContent` always gives back a string.'
    },
    {
      q: 'Why should you use `textContent` (not `innerHTML`) to show a name a user typed?',
      options: ['It is faster to type', 'It makes text bigger', 'innerHTML does not work with names', 'With innerHTML, tags the user typed would become real HTML on your page'],
      answer: 3,
      hint: 'Remember the prankster at the café.',
      explain: '`innerHTML` obeys any tags in the text. `textContent` keeps user text harmless.'
    },
    {
      q: 'The page has `<p id="info">Lives: <span id="lives">3</span></p>`. What happens after `document.getElementById("info").textContent = "Lives: 2";`?',
      options: ['The span is replaced — it no longer exists', 'Only the number in the span changes', 'Nothing changes', 'An error appears'],
      answer: 0,
      hint: 'Setting textContent replaces **everything** inside the element.',
      explain: 'The paragraph\'s whole inside is replaced with plain text, so the `<span id="lives">` disappears.'
    },
    {
      q: 'What does the page show after this code runs?',
      code: 'let count = 0;\nconst countText = document.getElementById("count");\n\nfunction add() {\n  count = count + 1;\n  countText.textContent = "Count: " + count;\n}\n\nadd();\nadd();',
      options: ['Count: 0', 'Count: 1', 'Count: 2', 'Count: 11'],
      answer: 2,
      hint: 'The function runs twice. `count` is a real number variable.',
      explain: '`count` goes 0 → 1 → 2, and each call copies it to the page, so it shows **Count: 2**.'
    }
  ],
  flashcards: [
    { front: 'What type of value does `textContent` give you?', back: 'Always a string — use `Number()` before doing maths.' },
    { front: 'textContent vs innerHTML?', back: '`textContent` = plain text (tags shown as characters). `innerHTML` = HTML (tags become real elements).' },
    { front: 'Which should you use for text a user typed?', back: '`textContent` — it keeps user text harmless.' },
    { front: 'The counter pattern?', back: 'Change the variable first (`count = count + 1;`), then copy it to the page (`el.textContent = count;`).' }
  ],
  summary: [
    '`textContent` reads or replaces the plain text inside an element. It is always a **string**.',
    'Convert page text with `Number()` before doing maths, or keep the real number in a variable.',
    'Setting `textContent` or `innerHTML` **replaces everything** inside the element, child elements too.',
    '`innerHTML` turns tags into real HTML — use it only for HTML you wrote yourself.',
    'Use `textContent` for anything a user typed. Put "update the variable, then update the page" inside a function.'
  ]
});
