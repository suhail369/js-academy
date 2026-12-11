JSA.lesson({
  id: 'l8-6',
  title: 'Changing Styles',
  objectives: [
    'Change how an element looks with `element.style`, using camelCase names such as `backgroundColor`.',
    'Write style values as strings with units, such as `"24px"`.',
    'Add, remove, toggle and check classes with `classList.add()`, `.remove()`, `.toggle()` and `.contains()`.',
    'Explain why switching CSS classes is usually better than setting lots of styles from JavaScript.'
  ],
  explanation: [
    'Changing text is great, but changing **looks** makes a page feel alive: a button turning green, a card glowing, a whole page switching to dark mode. JavaScript has two tools for this: the `style` property and the `classList` property.',
    'Every element has a **`style`** property. It is an object holding the element\'s own CSS. Set one of its properties and the look changes at once: `swatch.style.color = "white";`.',
    'CSS names with a dash, like `background-color`, are written in **camelCase** in JavaScript: `backgroundColor`, `fontSize`, `borderRadius`. Why? Because in JavaScript a dash means **minus**! `style.background-color` would mean "`style.background` take away `color`" — nonsense.',
    'Style values are **strings**, written exactly as in CSS, **including units**: `"24px"`, `"50%"`, `"tomato"`, `"none"`. A bare number such as `box.style.width = 200;` is simply ignored, because CSS does not know if you meant pixels, percent or something else. If you have a number in a variable, join on the unit: `size + "px"`.',
    'The **better** way to change looks is with **classes**. You write the look once in CSS — for example `.dark { background: #1e1e2e; color: #f5f5f5; }` — and JavaScript just switches the class on or off. Every element has a **`classList`** with handy methods:\n- `classList.add("dark")` — add a class.\n- `classList.remove("dark")` — remove a class.\n- `classList.toggle("dark")` — add it if it is missing, remove it if it is there. Perfect for on/off switches!\n- `classList.contains("dark")` — `true` or `false`: does it have the class?',
    '`classList` changes **one class at a time** and leaves the others alone. That is why it is safer than setting `className`, which replaces **all** the classes at once.',
    'Why are classes best practice? CSS stays in charge of **looks** and JavaScript stays in charge of **behaviour**. One line of JavaScript can change many styles. And a designer can restyle `.dark` later without touching your code. Use `style` for one-off or **calculated** values (like a width worked out from a number); use classes for everything else.'
  ],
  keyTerms: [
    { term: 'style property', meaning: 'An object on every element holding its own CSS, e.g. `element.style.color = "red";`.' },
    { term: 'camelCase', meaning: 'Writing joined words with each new word starting with a capital: `backgroundColor`. Used for CSS names in JavaScript.' },
    { term: 'unit', meaning: 'What a CSS number measures, such as `px` (pixels) or `%`. Style values need them: `"20px"`.' },
    { term: 'classList', meaning: 'A property of every element with methods to add, remove, toggle and check its classes.' },
    { term: 'toggle', meaning: 'Switch something to the opposite: add a class if it is missing, remove it if it is there.' },
    { term: 'inline style', meaning: 'CSS set directly on one element (which is what `element.style` does), rather than in the CSS file.' }
  ],
  realLife: {
    emoji: '👕',
    title: 'School uniform vs. painting your clothes',
    text: 'Imagine your school has a **PE kit**: a whole outfit that is already designed. On sports day, you just put it on — one action and your whole look changes. That is `classList.add("pe-kit")`. Taking it off is `classList.remove`. The other way would be to paint your T-shirt red, then dye your shorts, then colour your socks, one by one — that is `style.backgroundColor`, `style.color`, `style.border`... It works, but it is slow, messy and hard to undo. Most of the time, put on the outfit (use a class). Paint only for one special detail.'
  },
  visual: [
    {
      type: 'table',
      caption: 'CSS names and their JavaScript (camelCase) versions',
      headers: ['In CSS', 'In JavaScript', 'Example value'],
      rows: [
        ['`color`', '`style.color`', '`"white"`'],
        ['`background-color`', '`style.backgroundColor`', '`"tomato"`'],
        ['`font-size`', '`style.fontSize`', '`"24px"`'],
        ['`border-radius`', '`style.borderRadius`', '`"50%"`'],
        ['`text-align`', '`style.textAlign`', '`"center"`']
      ]
    },
    {
      type: 'compare',
      caption: 'Two ways to change looks',
      columns: [
        { title: 'element.style', emoji: '🖌️', points: ['Changes one CSS property at a time', 'camelCase names, string values with units', 'Good for one-off or calculated values', 'Mixes looks into your JavaScript'] },
        { title: 'element.classList', emoji: '👕', points: ['Switches a whole CSS look on or off', '`add`, `remove`, `toggle`, `contains`', 'Best practice for most changes', 'Looks stay in the CSS'] }
      ]
    }
  ],
  syntax: {
    code: 'element.style.backgroundColor = "tomato";   // camelCase name, string value\nelement.style.fontSize = "24px";            // remember the unit!\n\nelement.classList.add("dark");              // switch a class on\nelement.classList.remove("dark");           // switch it off\nelement.classList.toggle("dark");           // flip it\nelement.classList.contains("dark");         // true or false',
    notes: [
      'CSS names with dashes become camelCase: `background-color` → `backgroundColor`.',
      'Style values are strings with units: `"24px"`, not `24`.',
      'Class names in `classList` have **no dot**: `add("dark")`, not `add(".dark")`.',
      '`toggle` returns `true` if the class is now on, and `false` if it is now off.'
    ]
  },
  example: {
    title: 'The Colour Lab',
    html: `<div id="lab" class="card">
  <h2>🎨 Colour Lab</h2>
  <div id="swatch">Paint me!</div>
  <p id="info">Mixing colours...</p>
</div>`,
    css: `body { font-family: sans-serif; padding: 16px; }
.card { background: #ffffff; color: #222222; padding: 16px; border-radius: 16px; border: 2px solid #dddddd; width: 260px; }
.dark { background: #1e1e2e; color: #f5f5f5; border-color: #555555; }
#swatch { width: 100px; height: 100px; background: #cccccc; display: flex; align-items: center; justify-content: center; font-weight: bold; }`,
    code: `const swatch = document.getElementById("swatch");
const lab = document.getElementById("lab");
const info = document.getElementById("info");

// 1. Inline styles with element.style
swatch.style.backgroundColor = "tomato";
swatch.style.color = "white";
swatch.style.borderRadius = "50%";

let size = 100;
size = size + 40;
swatch.style.width = size + "px";
swatch.style.height = size + "px";

console.log(swatch.style.backgroundColor);
console.log(swatch.style.width);

// 2. Whole looks with classList
lab.classList.add("dark");
console.log(lab.classList.contains("dark"));

const isDark = lab.classList.toggle("dark");
console.log("Dark mode on?", isDark);

lab.classList.toggle("dark");
info.textContent = "Dark mode: " + lab.classList.contains("dark");
console.log(lab.className);`,
    output: `On the page, the grey square becomes a bigger tomato-red circle (140px wide) with white "Paint me!" text, the card switches to dark mode (dark background, light text) and the last line says "Dark mode: true". The console shows:
tomato
140px
true
Dark mode on? false
card dark`,
    dom: true
  },
  lineByLine: [
    { code: 'swatch.style.backgroundColor = "tomato";', explain: 'CSS `background-color` becomes `backgroundColor` in JavaScript. The value is a string, just like in CSS.' },
    { code: 'swatch.style.borderRadius = "50%";', explain: 'Rounding the corners by 50% turns the square into a circle.' },
    { code: 'swatch.style.width = size + "px";', explain: '`size` is the number 140. Joining `"px"` gives the string `"140px"` — a value CSS understands. A calculated value like this is a good use of `style`.' },
    { code: 'lab.classList.add("dark");', explain: 'Switch on the `.dark` look written in the CSS. The `card` class stays — `classList` only touches the class you name.' },
    { code: 'const isDark = lab.classList.toggle("dark");', explain: 'The card already has `dark`, so `toggle` **removes** it and returns `false`. We store that answer in `isDark`.' },
    { code: 'lab.classList.toggle("dark");', explain: 'Toggle again: now `dark` is missing, so it is **added** back. Dark mode is on.' },
    { code: 'console.log(lab.className);', explain: '`className` shows all the classes as one string: `card dark`.' }
  ],
  mistakes: [
    {
      title: 'Using CSS dashes in JavaScript',
      wrong: `box.style.background-color = "gold";`,
      right: `box.style.backgroundColor = "gold";`,
      why: 'In JavaScript a dash is a **minus sign**, so this line makes no sense and causes a *SyntaxError*. Drop the dash and capitalise the next letter: `backgroundColor`.'
    },
    {
      title: 'Forgetting the unit',
      wrong: `title.style.fontSize = 30;`,
      right: `title.style.fontSize = "30px";`,
      why: 'CSS needs to know **what** 30 means — pixels? percent? Without a unit the browser quietly ignores the value, and nothing changes. Write the value as a string with its unit.'
    },
    {
      title: 'Replacing all the classes with className',
      wrong: `// <div id="lab" class="card">
lab.className = "dark";   // "card" is gone!`,
      right: `// <div id="lab" class="card">
lab.classList.add("dark"); // now "card dark"`,
      why: 'Setting `className` replaces **every** class, so the `card` look disappears. `classList.add` adds one class and keeps the others.'
    },
    {
      title: 'Putting a dot in the class name',
      wrong: `lab.classList.add(".dark");`,
      right: `lab.classList.add("dark");`,
      why: 'The dot belongs to CSS **selectors**. In `classList` you give the class name itself. With the dot, the element gets a strange class called `.dark` that your CSS rule `.dark { }` does not match.'
    }
  ],
  teacher: {
    overview: 'Students learn two tools: `style` (one property at a time, camelCase, string values with units) and `classList` (switch whole CSS looks on and off). The best-practice message is: **looks belong in CSS, JavaScript switches classes**. `toggle` will become their favourite method once events arrive in Lesson 8.9, so make sure they really understand it.',
    script: [
      'Start with the uniform analogy: one action to put on a whole PE kit (a class) versus painting each item of clothing separately (style).',
      'Write `background-color` on the board. Ask: "What does a dash mean in maths?" (Minus.) Then rewrite it as `backgroundColor` and explain camelCase.',
      'Open the example. Run only the first half (comment out the classList part). Change `"tomato"` to their favourite colour and `40` to a different growth amount.',
      'Show the units mistake: set `swatch.style.width = 300;` and watch nothing happen. Fix it with `"300px"`.',
      'Now the classList half. Before running, ask them to predict each `toggle`. Use a real light switch (or a torch) to act out toggle: "if it is on, turn it off; if it is off, turn it on".',
      'Show: open the CSS and change the `.dark` colours. Point out that the JavaScript did not need to change at all — that is why classes are best practice.',
      'Demonstrate `className = "dark"` wiping out the `card` class, then fix it with `classList.add`.',
      'Practice and quiz. Ask: "When would you still use style instead of a class?" (For one-off or calculated values, like a width from a number.)'
    ],
    questionsToAsk: [
      'What is `font-size` called in JavaScript? (`fontSize`.)',
      'Why does `box.style.width = 200;` not work? (No unit — it should be `"200px"`.)',
      'If an element has the class `dark`, what does `classList.toggle("dark")` do? (Removes it and returns `false`.)',
      'Why is `classList.add` safer than setting `className`? (It keeps the other classes.)'
    ],
    watchFor: [
      'Writing dashes in style names.',
      'Missing units or missing quotes around values.',
      'Putting a dot in `classList.add(".name")`.',
      'Using lots of `style` lines where one class would do.'
    ],
    explorerTips: 'Let them play with `style.backgroundColor` and named colours first — instant, colourful feedback builds confidence. Introduce `classList.add` and `remove` before `toggle`, and act out `toggle` physically several times.',
    challengerTips: 'Show that colours written as hex are read back as `rgb(...)`, and that `element.style` only shows inline styles (use `getComputedStyle` to see the final look). The challenge combines arrays, the `forEach` index and calculated widths.'
  },
  explorer: {
    analogy: 'Think of a **dressing-up box** for each element:\n- `classList.add("pirate")` — put on the pirate costume.\n- `classList.remove("pirate")` — take it off.\n- `classList.toggle("pirate")` — "If you are wearing it, take it off. If not, put it on!"\n- `classList.contains("pirate")` — "Are you wearing the pirate costume?" (yes = `true`, no = `false`).\n\nThe costumes are designed in the CSS. JavaScript just tells the element which costume to wear.'
  },
  challenger: {
    deeper: '**Reading styles:** `element.style` only knows about **inline** styles — ones set by JavaScript (or a `style` attribute). Styles from the CSS file are not in it, so reading them gives an empty string. To see the final, calculated look, use `getComputedStyle(element)`.\n\n**Colours come back changed:** if you set a hex colour like `"#ffffff"`, reading it back gives `"rgb(255, 255, 255)"`. Named colours such as `"tomato"` come back as written.\n\n**Removing an inline style:** set it to an empty string, `element.style.color = "";`, and the CSS file\'s style takes over again.\n\n**Forcing toggle:** `classList.toggle("dark", true)` always adds and `classList.toggle("dark", false)` always removes — handy when you already know which state you want.\n\nTry this on the Colour Lab page from the example:',
    code: `const swatch = document.getElementById("swatch");

console.log("Inline colour: [" + swatch.style.color + "]");
swatch.style.color = "#ffffff";
console.log(swatch.style.color);

console.log(getComputedStyle(swatch).fontWeight);`,
    output: `Inline colour: []
rgb(255, 255, 255)
700`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'Which line is the JavaScript version of the CSS `font-size: 20px;`?',
      options: ['`el.style.font-size = "20px";`', '`el.style.fontSize = 20;`', '`el.style.FontSize = "20px";`', '`el.style.fontSize = "20px";`'],
      answer: 3,
      hints: ['Dashes become camelCase.', 'The value needs a unit, and it is a string.'],
      solution: '`el.style.fontSize = "20px";` — camelCase name (small f, capital S) and a string value with its unit.'
    },
    {
      id: 'p2', type: 'predict', dom: true,
      q: 'The page has `<div id="potion" class="bottle">🧪</div>`. Trace each `toggle`. What does this print?',
      html: `<div id="potion" class="bottle">🧪</div>`,
      code: `const potion = document.getElementById("potion");
potion.classList.toggle("glow");
potion.classList.toggle("glow");
potion.classList.toggle("glow");
console.log(potion.classList.contains("glow"));
console.log(potion.className);`,
      options: ['false\nbottle', 'true\nglow', 'true\nbottle glow', 'false\nbottle glow'],
      answer: 2,
      hints: ['Toggle 1 adds, toggle 2 removes… what does toggle 3 do?', '`classList` keeps the `bottle` class that was already there.'],
      solution: 'Toggle 1 adds `glow`, toggle 2 removes it, toggle 3 adds it again — so `contains` is **true**. The original `bottle` class is untouched, so `className` is **bottle glow**.'
    },
    {
      id: 'p3', type: 'tf',
      q: 'True or false: `classList.add("dark")` removes all the other classes the element already had.',
      answer: false,
      hints: ['Which one replaces everything: `className` or `classList`?'],
      solution: '**False.** `classList.add` adds just one class and keeps the rest. It is setting `className` that replaces all the classes.'
    },
    {
      id: 'p4', type: 'fill', dom: true,
      q: 'Fill in the blank so the box gets a gold background (CSS: `background-color: gold;`).',
      html: `<div id="box">⭐</div>`,
      code: `const box = document.getElementById("box");
box.style.___ = "gold";
console.log(box.style.backgroundColor);`,
      blanks: [['backgroundColor']],
      output: 'gold',
      hints: ['Remove the dash from `background-color` and capitalise the next letter.'],
      solution: '`box.style.backgroundColor = "gold";` — the camelCase version of `background-color`.'
    },
    {
      id: 'p5', type: 'error', dom: true,
      q: 'Zara wants a huge title, but nothing changes and the console prints an empty line. What is wrong?',
      html: `<h1 id="title">Space Quiz</h1>`,
      code: `const title = document.getElementById("title");
title.style.fontSize = 40;
console.log(title.style.fontSize);`,
      options: [
        '`fontSize` should be `font-size`.',
        'Headings cannot change size.',
        'The value needs a unit and must be a string: `"40px"`.',
        'She must use `innerHTML` to change size.'
      ],
      answer: 2,
      solutionCode: `const title = document.getElementById("title");
title.style.fontSize = "40px";
console.log(title.style.fontSize);`,
      output: '40px',
      hints: ['How would you write a font size in a CSS file?', 'What does the number 40 measure?'],
      solution: 'CSS values need units. A bare `40` is ignored, so the style stays empty. `"40px"` works and prints **40px**.'
    },
    {
      id: 'p6', type: 'code', dom: true,
      q: '**Theme switcher.** Write a function `setTheme(mode)`. If `mode` is `"dark"`, add the class `dark` to the element with id `app`. Otherwise, remove the class `dark`.\n\nWrite the function only — the checker will call it.',
      html: `<div id="app" class="app">
  <h2>🌙 Night Reader</h2>
  <p>Comfy reading at any time of day.</p>
</div>`,
      css: `.app { padding: 16px; background: #ffffff; color: #222222; }
.dark { background: #121212; color: #eeeeee; }`,
      starter: 'function setTheme(mode) {\n  const app = document.getElementById("app");\n  // if mode is "dark", add the class; otherwise remove it\n}\n',
      solutionCode: `function setTheme(mode) {
  const app = document.getElementById("app");
  if (mode === "dark") {
    app.classList.add("dark");
  } else {
    app.classList.remove("dark");
  }
}`,
      check: {
        tests: 'setTheme("dark");\nconsole.log(document.getElementById("app").classList.contains("dark"));\nsetTheme("light");\nconsole.log(document.getElementById("app").classList.contains("dark"));\nconsole.log(document.getElementById("app").className);',
        output: 'true\nfalse\napp'
      },
      hints: ['Use an `if` / `else` that checks `mode === "dark"`.', 'Use `classList.add("dark")` in one branch and `classList.remove("dark")` in the other.'],
      solution: 'The `if` decides which `classList` method to use. After `setTheme("dark")` the class is there; after `setTheme("light")` it is gone, and the original `app` class is still safe.'
    },
    {
      id: 'p7', type: 'code', dom: true,
      q: 'Style the badge using `element.style`: make its text colour `white`, its background colour `purple` and its padding `12px`.',
      html: `<span id="badge">⭐ Star Reader</span>`,
      starter: 'const badge = document.getElementById("badge");\n\n// Three style lines\n',
      solutionCode: `const badge = document.getElementById("badge");

badge.style.color = "white";
badge.style.backgroundColor = "purple";
badge.style.padding = "12px";`,
      check: {
        tests: 'console.log(document.getElementById("badge").style.color);\nconsole.log(document.getElementById("badge").style.backgroundColor);\nconsole.log(document.getElementById("badge").style.padding);',
        output: 'white\npurple\n12px'
      },
      hints: ['The three properties are `color`, `backgroundColor` and `padding`.', 'Every value is a string. The padding needs `px`.'],
      solution: 'Three `style` lines: `color` and `backgroundColor` take colour names, and `padding` needs a unit: `"12px"`.'
    },
    {
      id: 'p8', type: 'mcq', track: 'explorer',
      q: 'Which `classList` method **adds** a class if it is missing and **removes** it if it is there?',
      options: ['`add`', '`toggle`', '`contains`', '`remove`'],
      answer: 1,
      hints: ['It works like a light switch.'],
      solution: '`toggle` flips the class: on if it was off, off if it was on.'
    },
    {
      id: 'p9', type: 'code', track: 'explorer', dom: true,
      q: 'Add the class `highlight` to the element with id `winner`. (It already has the class `name` — keep that one too!)',
      html: `<p id="winner" class="name">🏆 Ella</p>`,
      css: `.highlight { background: gold; font-weight: bold; }`,
      starter: '// Grab the winner and add the highlight class\n',
      solutionCode: `const winner = document.getElementById("winner");
winner.classList.add("highlight");`,
      check: {
        tests: 'console.log(document.getElementById("winner").className);',
        output: 'name highlight'
      },
      hints: ['Use `classList.add(...)`.', 'Do not put a dot before the class name.'],
      solution: '`winner.classList.add("highlight");` adds the new class and keeps `name`, so the classes are **name highlight**.'
    },
    {
      id: 'p10', type: 'code', track: 'challenger', dom: true,
      q: '**Traffic lights.** Write a function `setLight(colour)` that:\n1. removes the class `on` from **every** element with the class `bulb`, then\n2. adds the class `on` to the bulb whose id is `colour`.\n\nThat way only one light is ever on. Write the function only — the checker will call it.',
      html: `<div class="lights">
  <div id="red" class="bulb"></div>
  <div id="amber" class="bulb"></div>
  <div id="green" class="bulb"></div>
</div>`,
      css: `.bulb { width: 40px; height: 40px; border-radius: 50%; background: #333333; margin: 6px; }
#red.on { background: red; }
#amber.on { background: orange; }
#green.on { background: limegreen; }`,
      starter: 'function setLight(colour) {\n  // 1. Turn every bulb off\n\n  // 2. Turn the chosen bulb on\n\n}\n',
      solutionCode: `function setLight(colour) {
  const bulbs = document.querySelectorAll(".bulb");
  bulbs.forEach(function (bulb) {
    bulb.classList.remove("on");
  });
  document.getElementById(colour).classList.add("on");
}`,
      check: {
        tests: 'setLight("red");\nsetLight("green");\nconsole.log(document.getElementById("red").classList.contains("on"));\nconsole.log(document.getElementById("amber").classList.contains("on"));\nconsole.log(document.getElementById("green").classList.contains("on"));\nconsole.log(document.querySelectorAll(".on").length);',
        output: 'false\nfalse\ntrue\n1'
      },
      hints: ['Use `querySelectorAll(".bulb")` and `forEach` to remove `on` from all of them.', 'Then `document.getElementById(colour)` finds the chosen bulb — add `on` to it.'],
      solution: 'First every bulb is switched off with `forEach` and `classList.remove`. Then only the chosen bulb gets `on`. After red and then green, only green is on — exactly **1** element has the class `on`. This "reset all, then set one" pattern is used for tabs, menus and selected items everywhere.'
    },
    {
      id: 'p11', type: 'open', track: 'challenger',
      q: 'Noah wants a "danger" warning look: red background, white text, bold font, a thick border, bigger text and rounded corners. He plans to write six `style` lines in JavaScript. Suggest a better way and give **two** reasons it is better.',
      hints: ['Where could all six looks be written once?', 'Think about how many lines of JavaScript it would take, and who might change the design later.'],
      solution: 'Write a CSS class, for example `.danger { background: red; color: white; font-weight: bold; border: 4px solid darkred; font-size: 24px; border-radius: 8px; }`, and in JavaScript just do `warning.classList.add("danger");`. Reasons: (1) **one line** of JavaScript instead of six, and removing the look is just as easy with `classList.remove`; (2) the **looks stay in the CSS**, so the design can be changed later without touching the JavaScript; (3) the same class can be reused on any other element.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code', dom: true,
    q: '**Rainbow bar chart.** The page has five elements with the class `bar`, and you have this array:\n`const colours = ["red", "orange", "gold", "green", "blue"];`\n\nUse `querySelectorAll` and `forEach` to give each bar:\n- the background colour from the array at the **same index**, and\n- a width of `(index + 1) * 40` pixels (so 40px, 80px, 120px…).\n\nThen add the class `tallest` to the **last** bar only.\n\n(Tip: `forEach` can give you a second parameter — the index: `function (bar, index) { … }`.)',
    html: `<div class="bar">1</div>
<div class="bar">2</div>
<div class="bar">3</div>
<div class="bar">4</div>
<div class="bar">5</div>`,
    css: `.bar { height: 28px; margin: 4px 0; color: white; font-weight: bold; padding-left: 6px; background: #999999; }
.tallest { outline: 3px dashed black; }`,
    starter: 'const colours = ["red", "orange", "gold", "green", "blue"];\nconst bars = document.querySelectorAll(".bar");\n\n// Loop through the bars with forEach (use the index!)\n\n// Add the class "tallest" to the last bar\n',
    solutionCode: `const colours = ["red", "orange", "gold", "green", "blue"];
const bars = document.querySelectorAll(".bar");

bars.forEach(function (bar, index) {
  bar.style.backgroundColor = colours[index];
  bar.style.width = (index + 1) * 40 + "px";
});

bars[bars.length - 1].classList.add("tallest");`,
    check: {
      tests: 'document.querySelectorAll(".bar").forEach(function (bar) { console.log(bar.style.backgroundColor + " " + bar.style.width + " " + bar.classList.contains("tallest")); });',
      output: 'red 40px false\norange 80px false\ngold 120px false\ngreen 160px false\nblue 200px true'
    },
    hints: [
      'Inside `forEach`, `colours[index]` is the colour for the current bar.',
      'Work out the number first, then add the unit: `(index + 1) * 40 + "px"`. The brackets make the maths happen before the joining.',
      'The last bar is `bars[bars.length - 1]` — just like the last item of an array.'
    ],
    solution: '`forEach` gives each bar and its index (0 to 4). The colour comes from `colours[index]`, and the width is calculated, then turned into a CSS string with `+ "px"` — a perfect job for `style`, because the value is calculated. Finally `bars[bars.length - 1]` is the last bar, and `classList.add("tallest")` gives it the special outline from the CSS.'
  },
  quiz: [
    {
      q: 'What is the JavaScript name for the CSS property `background-color`?',
      options: ['`background-color`', '`backgroundcolor`', '`BackgroundColor`', '`backgroundColor`'],
      answer: 3,
      hint: 'Remove the dash, then capitalise the next letter.',
      explain: 'CSS dashes become camelCase in JavaScript: `backgroundColor`.'
    },
    {
      q: 'An element already has the class `dark`. What does `classList.toggle("dark")` do?',
      options: ['Removes the class', 'Adds it a second time', 'Nothing', 'Causes an error'],
      answer: 0,
      hint: 'Toggle flips the class to the opposite.',
      explain: 'Because the class is already there, `toggle` removes it (and returns `false`).'
    },
    {
      q: 'Which is usually the **best practice** for changing several styles at once?',
      options: ['Write lots of `style` lines', 'Use `innerHTML`', 'Write the look as a CSS class and switch it on with `classList.add`', 'Change the HTML file'],
      answer: 2,
      hint: 'Put on the whole PE kit in one go.',
      explain: 'Keep the looks in CSS and let JavaScript switch classes. One line changes many styles.'
    },
    {
      q: 'Why does `box.style.width = 200;` not change the box?',
      options: ['Width cannot be changed', 'The value needs a unit and quotes, like `"200px"`', '`width` must be written `Width`', 'You must use `classList`'],
      answer: 1,
      hint: '200 what? Pixels? Percent?',
      explain: 'CSS values need units. Without one, the browser ignores the value.'
    },
    {
      q: 'What does this print?',
      code: 'card.classList.add("shiny");\ncard.classList.add("big");\ncard.classList.remove("shiny");\nconsole.log(card.classList.contains("shiny"), card.classList.contains("big"));',
      options: ['true true', 'true false', 'false false', 'false true'],
      answer: 3,
      hint: 'Track the classes after each line.',
      explain: '`shiny` was added then removed (false). `big` was added and stayed (true).'
    }
  ],
  flashcards: [
    { front: 'How do you write CSS `font-size` in JavaScript?', back: '`element.style.fontSize = "20px";` — camelCase, string value with a unit.' },
    { front: 'The four classList methods?', back: '`add`, `remove`, `toggle` (flip), `contains` (true/false).' },
    { front: 'Why is classList safer than setting className?', back: '`classList` changes one class and keeps the others; `className` replaces them all.' },
    { front: 'Best practice for changing looks?', back: 'Write the look as a CSS class; use JavaScript to switch the class on and off.' }
  ],
  summary: [
    '`element.style.property = "value";` changes one CSS property on one element.',
    'CSS names with dashes become **camelCase** (`backgroundColor`), and values are **strings with units** (`"24px"`).',
    '`classList.add`, `remove`, `toggle` and `contains` switch whole CSS looks on and off.',
    '`toggle` is perfect for on/off features like dark mode; it returns the new state.',
    'Best practice: looks live in CSS classes; JavaScript switches the classes. Use `style` for one-off or calculated values.'
  ]
});
