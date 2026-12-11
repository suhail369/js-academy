JSA.lesson({
  id: 'l9-10',
  title: 'Local Storage',
  objectives: [
    'Explain why normal variables are forgotten on refresh, and what local storage is for.',
    'Save, read, remove and clear data with `setItem`, `getItem`, `removeItem` and `clear`.',
    'Remember that stored values are always **strings**, and use `Number()` and JSON to get real numbers, arrays and objects back.',
    'Handle missing data (`null`) with a sensible default.',
    'Build a visit counter and save a player\'s settings.'
  ],
  explanation: [
    'Every time you refresh or close a page, all its variables are wiped clean and the program starts from scratch. That is why a game forgets your high score unless it saves it somewhere. **Local storage** is a small storage space that the browser gives each website. Anything you put there **survives** refreshing, closing the tab, and even restarting the computer.',
    'Local storage works like a wall of labelled drawers. Each drawer has a **key** (its label) and holds a **value**. You use the built-in `localStorage` object: `localStorage.setItem("key", value)` saves, `localStorage.getItem("key")` reads, `localStorage.removeItem("key")` empties one drawer, and `localStorage.clear()` empties every drawer for this website.',
    'Big rule: local storage can only hold **strings**. If you save the number `5`, it is turned into the text `"5"`, and that is what you get back. Use `Number(...)` to turn it back into a number before doing maths, or `"5" + 1` will give you `"51"`!',
    'For arrays and objects, use JSON from the last lesson: `JSON.stringify` before saving, and `JSON.parse` after loading. Without stringify, an array gets squashed into text like `star,moon`, and an object becomes the useless text `[object Object]`.',
    'If you ask for a key that was never saved, `getItem` gives back `null`. The very first time someone visits, nothing is saved yet, so always plan for `null`. Use `||` to give a default, like `localStorage.getItem("visits") || 0`, or check `if (saved === null)`.',
    'Each website gets its own storage that other websites cannot read, and each browser has its own (Chrome and Safari do not share). It holds about 5 MB, which is plenty for scores, settings and lists. It is **not** secret, so never store passwords in it.',
    'In this Academy, your playground has its own local storage that is saved just for you. Run the example twice and watch the visit number go up! The expected outputs in this lesson show the **first** run, when storage is empty.'
  ],
  keyTerms: [
    { term: 'local storage', meaning: 'A small storage space the browser gives each website. Saved items stay there after a refresh or restart.' },
    { term: 'key', meaning: 'The name (label) you save a value under, like `"visits"` or `"settings"`.' },
    { term: 'setItem()', meaning: 'Saves a value under a key: `localStorage.setItem("key", value)`. The value is turned into a string.' },
    { term: 'getItem()', meaning: 'Reads the value saved under a key. Gives back a string, or `null` if nothing was saved.' },
    { term: 'removeItem() / clear()', meaning: '`removeItem("key")` deletes one saved item; `clear()` deletes everything this website has saved.' },
    { term: 'persist', meaning: 'To keep existing after the program stops. Local storage data *persists*; normal variables do not.' }
  ],
  realLife: {
    emoji: '📔',
    title: 'The whiteboard and the diary',
    text: 'In class, anything written on the **whiteboard** is wiped at the end of every lesson. Normal variables are like that: refresh the page and they are gone. Your **diary** in your drawer is different: what you write stays there, day after day, until you rub it out. That is local storage. Each page of the diary has a heading (the **key**), and you can only **write words** on it, never stick real objects in. So to remember a whole list, you write it out as text first. In code, that is `JSON.stringify`!'
  },
  visual: [
    {
      type: 'compare',
      caption: 'Normal variables vs local storage',
      columns: [
        { title: 'Normal variables', emoji: '🧽', points: ['Live in the page\'s memory', 'Wiped on every refresh', 'Can hold any type: numbers, arrays, objects', 'Example: let visits = 3;'] },
        { title: 'Local storage', emoji: '🗄️', points: ['Saved by the browser for this website', 'Survive refreshes and restarts', 'Only hold strings (use JSON for arrays/objects)', 'Example: localStorage.setItem("visits", 3);'] }
      ]
    },
    {
      type: 'boxes',
      caption: 'Inside local storage after the example runs once: every value is a string.',
      items: [
        { label: 'visits', value: '"1"', note: 'a number saved as text' },
        { label: 'settings', value: '\'{"theme":"dark","fontSize":18,"sound":true}\'', note: 'an object saved as JSON text (removed again at the end)' }
      ]
    },
    {
      type: 'steps',
      caption: 'The round trip for an array',
      items: [
        { title: 'Make the data', text: '`const stickers = ["star", "moon"];`' },
        { title: 'Pack it', text: '`JSON.stringify(stickers)` turns it into the text `["star","moon"]`.' },
        { title: 'Save it', text: '`localStorage.setItem("stickers", ...)` puts the text in the "stickers" drawer.' },
        { title: 'Refresh!', text: 'All variables are wiped, but the drawer still holds the text.' },
        { title: 'Load and unpack', text: '`JSON.parse(localStorage.getItem("stickers"))` gives back a real array.' }
      ]
    }
  ],
  syntax: {
    code: 'localStorage.setItem("key", value);   // save (value is turned into a string)\nlocalStorage.getItem("key");          // read → a string, or null if missing\nlocalStorage.removeItem("key");       // delete one item\nlocalStorage.clear();                 // delete everything for this website\n\n// Numbers: convert back, with a default of 0\nconst count = Number(localStorage.getItem("count") || 0);\n\n// Arrays and objects: use JSON, with a default of an empty list\nlocalStorage.setItem("list", JSON.stringify(list));\nconst saved = JSON.parse(localStorage.getItem("list") || "[]");',
    notes: [
      'Keys and values are always **strings**. Numbers come back as text, so use `Number(...)`.',
      '`getItem` returns `null` when the key does not exist. `||` swaps `null` for a default value.',
      'Calling `setItem` on a key that already exists **replaces** the old value.',
      'Always `JSON.stringify` arrays and objects before saving, and `JSON.parse` them after loading.'
    ]
  },
  example: {
    title: 'A web page that remembers you',
    code: `// 1. A visit counter
let visits = Number(localStorage.getItem("visits") || 0);
visits = visits + 1;
localStorage.setItem("visits", visits);
console.log(\`Welcome! This is visit number \${visits}\`);

// 2. Storage always gives back text
console.log(typeof localStorage.getItem("visits"));

// 3. Saving settings (an object) with JSON
const settings = { theme: "dark", fontSize: 18, sound: true };
localStorage.setItem("settings", JSON.stringify(settings));

const loaded = JSON.parse(localStorage.getItem("settings"));
console.log(loaded.theme, loaded.fontSize);

// 4. Reading a key that was never saved
console.log(localStorage.getItem("nickname"));

// 5. Removing an item
localStorage.removeItem("settings");
console.log(localStorage.getItem("settings"));`,
    output: `Welcome! This is visit number 1
string
dark 18
null
null`,
    outputNote: 'This shows the **first** run. Press Run again and the visit number goes up — 2, 3, 4… — because the count is saved in Local Storage and remembered between runs. That is exactly what Local Storage is for!'
  },
  lineByLine: [
    { code: 'let visits = Number(localStorage.getItem("visits") || 0);', explain: 'Read the "visits" drawer. On the first visit it is empty, so `getItem` gives `null`, and `|| 0` swaps that for 0. On later visits it gives text like `"3"`, and `Number(...)` turns it into the number 3.' },
    { code: 'visits = visits + 1;', explain: 'Count this visit. Because `visits` is a real number, this adds (0 + 1 = 1) instead of joining text.' },
    { code: 'localStorage.setItem("visits", visits);', explain: 'Save the new count. The number 1 is stored as the text `"1"`. It will still be there after a refresh, so next time the page says visit number 2.' },
    { code: 'console.log(typeof localStorage.getItem("visits"));', explain: 'Proof of the big rule: what comes back is a `string`, even though we saved a number.' },
    { code: 'localStorage.setItem("settings", JSON.stringify(settings));', explain: 'Objects must be packed into JSON text before saving. The drawer now holds `{"theme":"dark","fontSize":18,"sound":true}`.' },
    { code: 'const loaded = JSON.parse(localStorage.getItem("settings"));', explain: 'Read the text back and unpack it into a real object, so `loaded.theme` and `loaded.fontSize` work. `fontSize` is a real number again.' },
    { code: 'console.log(localStorage.getItem("nickname"));', explain: 'Nothing was ever saved under "nickname", so `getItem` gives `null`. Not an error, just "nothing here".' },
    { code: 'localStorage.removeItem("settings");', explain: 'Empty the "settings" drawer. Reading it again gives `null`. (The visit counter is not removed, so it keeps counting each time you run the code.)' }
  ],
  mistakes: [
    {
      title: 'Doing maths with the stored text',
      wrong: `localStorage.setItem("lives", 3);
const lives = localStorage.getItem("lives");
console.log(lives + 1); // 31`,
      right: `localStorage.setItem("lives", 3);
const lives = Number(localStorage.getItem("lives"));
console.log(lives + 1); // 4`,
      why: 'Local storage turned 3 into the text `"3"`. And `"3" + 1` **joins** text instead of adding, giving `"31"`. Convert with `Number(...)` first.'
    },
    {
      title: 'Saving an array without JSON',
      wrong: `const stickers = ["star", "moon"];
localStorage.setItem("stickers", stickers);
// saved as the text: star,moon`,
      right: `const stickers = ["star", "moon"];
localStorage.setItem("stickers", JSON.stringify(stickers));
// saved as the text: ["star","moon"]`,
      why: 'setItem turns whatever you give it into a string. An array becomes `star,moon` (and an object becomes `[object Object]`), and JSON.parse cannot read that back. Always stringify arrays and objects first.'
    },
    {
      title: 'Forgetting about the very first visit',
      wrong: `const highScores = JSON.parse(localStorage.getItem("highScores"));
highScores.push(50); // TypeError on the first visit!`,
      right: `const highScores = JSON.parse(localStorage.getItem("highScores") || "[]");
highScores.push(50);`,
      why: 'On the first visit nothing is saved, so getItem gives `null`, JSON.parse(null) gives `null`, and `null.push(...)` crashes. With `|| "[]"`, an empty list is used when nothing is saved yet.'
    },
    {
      title: 'Changing the data but not saving it again',
      wrong: `const pets = JSON.parse(localStorage.getItem("pets") || "[]");
pets.push("hamster");
// refresh... the hamster is gone!`,
      right: `const pets = JSON.parse(localStorage.getItem("pets") || "[]");
pets.push("hamster");
localStorage.setItem("pets", JSON.stringify(pets));`,
      why: 'Loading gives you a **copy** in a normal variable. Changing that copy does not touch the drawer. Storage only changes when you call `setItem` again, so save after every change.'
    }
  ],
  teacher: {
    overview: 'The big idea: normal variables are wiped on every refresh, but local storage **persists**. The two "gotchas" that cause nearly every bug are: (1) everything is stored as a **string**, so numbers need `Number()` and arrays/objects need JSON; and (2) `getItem` returns **null** the first time, so there must always be a default. If students can explain the visit counter line by line, they have it.',
    script: [
      'In a playground, make `let score = 10;`, print it, then refresh the page and try to print it again. Ask: "Where did it go?" Say: "Variables live on a whiteboard that is wiped every refresh. Today we get a diary."',
      'Draw three drawers on paper labelled `visits`, `settings`, `nickname`. Write "1" on a slip and put it in `visits`. Stress that every slip is **writing on paper**: strings only.',
      'Run the example once. Then run it again, and again. Watch the visit number grow. Ask: "Why did it remember this time, when `score` didn\'t?"',
      'Show mistake 1: `lives + 1` gives `"31"`. Ask: "Why?" (Text + number joins.) Fix it with `Number(...)` together.',
      'Walk through the array round-trip visual: stringify → setItem → refresh → getItem → parse. Have a student act as the drawer, receiving only paper slips.',
      'Point at the `nickname` line: "Asking for a drawer that does not exist gives `null`, so we always need a plan B." Show `|| 0` and `|| "[]"`.',
      'On a real website (not the playground), show the browser\'s developer tools: Chrome → Application → Local Storage. Everything there is text!',
      'Practice questions, then the high-score challenge, which combines reduce, JSON and storage.'
    ],
    questionsToAsk: [
      'What happens to normal variables when you refresh the page? (They are wiped, and the program starts again.)',
      'What type is every value in local storage? (A string.)',
      'What does getItem return for a key that was never saved? (`null`.)',
      'How do you save an array? (`JSON.stringify` it first, then `setItem`.)',
      'Why should you never store a password in local storage? (It is not secret: anyone using that browser, or any code on the site, can read it.)'
    ],
    watchFor: [
      'Getting `"31"` instead of 4 because the stored number is text.',
      'Saving arrays or objects without JSON.stringify.',
      'No default for the first visit, so `JSON.parse(null)` gives `null` and the next line crashes.',
      'Changing loaded data but forgetting to call setItem again.',
      'Thinking storage follows you to another computer or browser. It does not.'
    ],
    explorerTips: 'Keep the whiteboard-and-diary picture and the paper drawers on the table. Start with plain text only (save and read a favourite colour), then the visit counter, and only then arrays with JSON. Run the counter many times so they *feel* the memory working. Repeat the rule "storage only holds strings" often.',
    challengerTips: 'Ask them to write reusable `save(key, value)` and `load(key, fallback)` helpers (see the challenger section). Discuss sessionStorage (wiped when the tab closes), the ~5 MB limit, and why storage is per browser. The high-score challenge combines reduce + JSON + storage; extend it to keep only the top 3 scores.'
  },
  explorer: {
    analogy: 'Picture a **whiteboard** and a **diary**.\n\n- Normal variables are written on the whiteboard. Every time the page refreshes, someone wipes it clean.\n- Local storage is your diary in a drawer. What you write stays there, day after day.\n- `setItem("mood", "happy")` means: write "happy" on the diary page headed *mood*.\n- `getItem("mood")` means: open the diary to the *mood* page and read it.\n- If there is no *mood* page yet, you find nothing at all: `null`.\n- You can only **write words** in a diary. To remember a whole list, you write it out as text first. That is `JSON.stringify`!'
  },
  challenger: {
    deeper: 'Typing JSON.stringify and JSON.parse every time gets boring, so professionals write two small **helper functions**, `save(key, value)` and `load(key, fallback)`, that do the JSON work and handle "nothing saved yet" in one place.\n\nA few more facts: local storage holds about 5 MB per website. There is also **sessionStorage**, with exactly the same methods, which is wiped when the tab is closed. Storage belongs to one website in one browser: data saved in Chrome is not visible in Safari, or on a friend\'s computer. Because any script on the page can read it, never put passwords or secrets there.',
    code: `function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function load(key, fallback) {
  const text = localStorage.getItem(key);
  if (text === null) {
    return fallback;
  }
  return JSON.parse(text);
}

save("bestTimes", [42, 38]);
const times = load("bestTimes", []);
times.push(35);
save("bestTimes", times);

console.log(load("bestTimes", []));
console.log(load("petName", "No pet saved yet"));`,
    output: `[42, 38, 35]
No pet saved yet`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'You save a number with `localStorage.setItem("level", 4);`. What **type** of value does `localStorage.getItem("level")` give back?',
      options: ['number', 'string', 'object', 'boolean'],
      answer: 1,
      hints: ['Remember the diary: you can only write words in it.'],
      solution: 'A **string**. Local storage turns everything into text, so you get `"4"` back. Use `Number(...)` if you need to do maths with it.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'Assume storage starts empty. What does this print?',
      code: `localStorage.setItem("lives", 3);
const lives = localStorage.getItem("lives");
console.log(lives + 1);`,
      answer: '31',
      hints: ['What type is `lives` after getItem?', 'What does `+` do when one side is text?'],
      solution: 'It prints **31**. `lives` is the text `"3"`, and `"3" + 1` joins them into `"31"`. To get 4, write `Number(localStorage.getItem("lives")) + 1`.'
    },
    {
      id: 'p3', type: 'predict',
      q: 'Nothing has been saved under this key. What does this print?',
      code: `const dragon = localStorage.getItem("dragonName");
console.log(dragon);`,
      options: ['undefined', '""', 'null', 'An error'],
      answer: 2,
      hints: ['getItem does not crash when a key is missing. It gives back a special "nothing here" value.'],
      solution: 'It prints **null**. `getItem` returns `null` for a key that was never saved. That is why we give defaults with `||`.'
    },
    {
      id: 'p4', type: 'fill',
      q: 'Fill in the blanks to save the `badges` array properly and then load it back as a real array.',
      code: `const badges = ["swimmer", "artist"];
localStorage.setItem("badges", JSON.___(badges));
const loaded = JSON.___(localStorage.getItem("badges"));
console.log(loaded.length);`,
      blanks: [['stringify'], ['parse']],
      output: '2',
      hints: ['Before saving: turn the array into text.', 'After loading: turn the text back into an array.'],
      solution: '`JSON.stringify(badges)` packs the array into the text `["swimmer","artist"]` for saving. `JSON.parse(...)` unpacks it back into a real array, so `loaded.length` is **2**.'
    },
    {
      id: 'p5', type: 'error',
      q: 'Zara\'s code crashes with a SyntaxError on the `JSON.parse` line. What went wrong?',
      code: `const stickers = ["star", "moon"];
localStorage.setItem("stickers", stickers);
const loaded = JSON.parse(localStorage.getItem("stickers"));
console.log(loaded);`,
      options: [
        'The array was saved without `JSON.stringify`, so it was stored as the text `star,moon`, which is not valid JSON.',
        '`getItem` needs a second argument.',
        'Arrays cannot be kept in local storage at all.',
        'The key must be written in single quotes.'
      ],
      answer: 0,
      solutionCode: `const stickers = ["star", "moon"];
localStorage.setItem("stickers", JSON.stringify(stickers));
const loaded = JSON.parse(localStorage.getItem("stickers"));
console.log(loaded);`,
      output: '["star", "moon"]',
      hints: ['What does setItem do to an array it is given directly?', 'Is the text `star,moon` valid JSON?'],
      solution: 'setItem turns the array into the plain text `star,moon`, and JSON.parse cannot read that. Stringify before saving: `localStorage.setItem("stickers", JSON.stringify(stickers));`. Now parsing gives back the real array `["star", "moon"]`.'
    },
    {
      id: 'p6', type: 'code',
      q: 'Save the object `{ avatar: "fox", volume: 4 }` under the key `"profile"`. Then load it back into a variable called `profile` and print `Avatar: fox, volume: 4` using the loaded object.',
      starter: 'const myProfile = { avatar: "fox", volume: 4 };\n\n// 1. Save myProfile under the key "profile" (use JSON!)\n\n// 2. Load it back into a variable called profile\n\n// 3. Print: Avatar: fox, volume: 4\n',
      solutionCode: `const myProfile = { avatar: "fox", volume: 4 };

localStorage.setItem("profile", JSON.stringify(myProfile));

const profile = JSON.parse(localStorage.getItem("profile"));

console.log(\`Avatar: \${profile.avatar}, volume: \${profile.volume}\`);`,
      check: { output: 'Avatar: fox, volume: 4' },
      hints: [
        'Saving: `localStorage.setItem("profile", JSON.stringify(myProfile));`',
        'Loading: `JSON.parse(localStorage.getItem("profile"))`. Then use a template literal with `profile.avatar` and `profile.volume`.'
      ],
      solution: 'Stringify the object to save it, then getItem + JSON.parse to load it back as a real object. A template literal builds the sentence: `Avatar: fox, volume: 4`.'
    },
    {
      id: 'p7', type: 'tf',
      q: 'True or false: if you save the number `10` in local storage, you get the number `10` back.',
      answer: false,
      hints: ['What is the one type local storage can hold?'],
      solution: '**False.** You get the **string** `"10"` back. Local storage only stores text. Use `Number(...)` to turn it back into a number.'
    },
    {
      id: 'p8', type: 'mcq', track: 'explorer',
      q: 'Which line deletes just **one** saved item?',
      options: ['localStorage.clear();', 'localStorage.getItem("score");', 'localStorage.deleteAll();', 'localStorage.removeItem("score");'],
      answer: 3,
      hints: ['One of these empties EVERY drawer. Another only reads. One does not exist at all.'],
      solution: '`localStorage.removeItem("score");` deletes only the "score" item. `clear()` deletes everything for the website, `getItem` only reads, and `deleteAll` is not a real method.'
    },
    {
      id: 'p9', type: 'code', track: 'explorer',
      q: 'Save the text `"teal"` under the key `"favColour"`. Then read it back from local storage and print it.',
      starter: '// 1. Save "teal" under the key "favColour"\n\n// 2. Read it back and print it\n',
      solutionCode: `localStorage.setItem("favColour", "teal");
const colour = localStorage.getItem("favColour");
console.log(colour);`,
      check: { output: 'teal' },
      hints: ['Saving uses `setItem` with two things: the key and the value.', 'Reading uses `getItem` with just the key.'],
      solution: '`setItem("favColour", "teal")` writes "teal" in the favColour drawer. `getItem("favColour")` reads it back, and console.log prints **teal**. Text needs no JSON or Number: it is already a string.'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger',
      q: 'Assume storage starts empty. The function is called three times. What does this print?',
      code: `function visit() {
  let count = Number(localStorage.getItem("count") || 0);
  count = count + 1;
  localStorage.setItem("count", count);
  return count;
}

visit();
visit();
console.log(visit());`,
      answer: '3',
      hints: ['Each call reads the saved count, adds 1 and saves it again.', 'Trace the drawer: empty → "1" → "2" → …'],
      solution: 'It prints **3**. Call 1: nothing saved, so 0 + 1 = 1 is saved. Call 2: reads "1", saves 2. Call 3: reads "2", saves 3 and returns 3. The function\'s `count` variable starts fresh each call, but the **storage** remembers between calls, just like between page visits.'
    },
    {
      id: 'p11', type: 'code', track: 'challenger',
      q: 'Write `addSticker(name)`. It should load the `"album"` array from local storage (or use an empty array if nothing is saved), add `name` to the end, save the array back as JSON, and **return** it. The starter\'s first line clears the album so every test starts fresh.',
      starter: 'localStorage.removeItem("album"); // start each test with an empty album\n\nfunction addSticker(name) {\n  // load, add, save, return\n}\n',
      solutionCode: `localStorage.removeItem("album"); // start each test with an empty album

function addSticker(name) {
  const album = JSON.parse(localStorage.getItem("album") || "[]");
  album.push(name);
  localStorage.setItem("album", JSON.stringify(album));
  return album;
}`,
      check: {
        output: '["panda", "koala", "otter"]\n["panda","koala","otter"]',
        tests: `addSticker("panda");
addSticker("koala");
console.log(addSticker("otter"));
console.log(localStorage.getItem("album"));`
      },
      hints: [
        'Load with a default: `JSON.parse(localStorage.getItem("album") || "[]")`.',
        'After `push`, remember to save again with `JSON.stringify`, then `return` the array.'
      ],
      solution: 'Each call loads the saved list (an empty list the first time), pushes the new sticker, saves it back and returns it. The last test line shows what is really in the drawer: the JSON **text** `["panda","koala","otter"]`, while the returned value is a real array.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**A high-score table that remembers.** Write two functions:\n- `saveScore(name, points)` loads the `"highScores"` array from local storage (or an empty array if nothing is saved), adds an object like `{ name: "Noah", points: 40 }` to it, and saves it back as JSON.\n- `getBest()` loads the array and uses `reduce` to return the score object with the **most** points.\n\nThe starter\'s first line clears old scores so every test starts fresh.',
    starter: 'localStorage.removeItem("highScores"); // fresh start for testing\n\nfunction saveScore(name, points) {\n  // load, add the new score object, save\n}\n\nfunction getBest() {\n  // load, then use reduce to find the highest points\n}\n',
    solutionCode: `localStorage.removeItem("highScores"); // fresh start for testing

function loadScores() {
  return JSON.parse(localStorage.getItem("highScores") || "[]");
}

function saveScore(name, points) {
  const scores = loadScores();
  scores.push({ name: name, points: points });
  localStorage.setItem("highScores", JSON.stringify(scores));
}

function getBest() {
  const scores = loadScores();
  return scores.reduce((best, score) => {
    if (score.points > best.points) {
      return score;
    }
    return best;
  }, scores[0]);
}`,
    check: {
      output: '{ name: "Priya", points: 75 }\n[{"name":"Noah","points":40},{"name":"Priya","points":75},{"name":"Leo","points":60}]',
      tests: `saveScore("Noah", 40);
saveScore("Priya", 75);
saveScore("Leo", 60);
console.log(getBest());
console.log(localStorage.getItem("highScores"));`
    },
    hints: [
      'Both functions need to load the scores, so a little `loadScores()` helper saves typing: `JSON.parse(localStorage.getItem("highScores") || "[]")`.',
      'In saveScore: load, `push({ name: name, points: points })`, then `setItem` with `JSON.stringify`.',
      'In getBest: reduce with the first score as the starting value, keeping whichever score has more points.'
    ],
    solution: 'A helper loads the array (empty the first time). `saveScore` loads, pushes a new object and saves the JSON text back, so the scores would survive a refresh. `getBest` loads the array and reduces it, starting with the first score as the champion and replacing it whenever a bigger score comes along. Priya\'s 75 wins. The last line shows the JSON text that is actually stored.'
  },
  quiz: [
    {
      q: 'Which line saves something into local storage?',
      options: ['localStorage.getItem("score", 10);', 'localStorage.save("score", 10);', 'localStorage.setItem("score", 10);', 'localStorage.score = save(10);'],
      answer: 2,
      hint: 'You *set* an item to save it.',
      explain: '`localStorage.setItem("score", 10);` saves 10 (as the text "10") under the key "score".'
    },
    {
      q: 'What does `getItem` give back for a key that was never saved?',
      options: ['null', 'undefined', '0', 'An empty string ""'],
      answer: 0,
      hint: 'It is the special "nothing here on purpose" value.',
      explain: 'getItem returns `null` when there is nothing saved under that key, so we give a default with `||`.'
    },
    {
      q: 'What does this print?',
      code: 'localStorage.setItem("age", 12);\nconsole.log(typeof localStorage.getItem("age"));',
      options: ['number', 'object', 'undefined', 'string'],
      answer: 3,
      hint: 'Local storage only holds one type of value.',
      explain: 'The number 12 was stored as the text "12", so typeof gives `string`.'
    },
    {
      q: 'What is the right way to save an array of names?',
      options: [
        'localStorage.setItem("names", names);',
        'localStorage.setItem("names", JSON.stringify(names));',
        'localStorage.setItem(JSON.parse(names));',
        'localStorage.setItem("names", names.length);'
      ],
      answer: 1,
      hint: 'Arrays must be packed into JSON text first.',
      explain: 'JSON.stringify turns the array into JSON text, which can be stored and later turned back with JSON.parse.'
    },
    {
      q: 'You refresh the page. Which of these is still there?',
      options: ['A variable made with let', 'An array made with const', 'An item saved with localStorage.setItem', 'The value of a function parameter'],
      answer: 2,
      hint: 'Only one of these is kept by the browser, outside the program.',
      explain: 'A refresh wipes every normal variable, but items in local storage persist.'
    }
  ],
  flashcards: [
    { front: 'What is local storage?', back: 'A small storage space each website gets in the browser. Saved items survive refreshes and restarts.' },
    { front: 'The four main localStorage methods?', back: 'setItem(key, value), getItem(key), removeItem(key), clear()' },
    { front: 'What type are values in local storage?', back: 'Always strings. Turn numbers back with Number(...).' },
    { front: 'What does getItem return when nothing is saved?', back: 'null, so give a default with ||, like getItem("visits") || 0.' },
    { front: 'How do you store an array or object?', back: 'JSON.stringify before setItem, and JSON.parse after getItem.' }
  ],
  summary: [
    '**Local storage** lets a web page remember things after a refresh, or even a restart.',
    '`setItem` saves, `getItem` reads, `removeItem` deletes one item, and `clear` deletes everything for the website.',
    'Everything is stored as a **string**: use `Number(...)` for numbers and **JSON** for arrays and objects.',
    '`getItem` returns `null` when nothing is saved, so always give a default (`|| 0`, `|| "[]"`).',
    'After changing loaded data, call `setItem` again or the change is lost. Never store passwords or secrets.'
  ]
});
