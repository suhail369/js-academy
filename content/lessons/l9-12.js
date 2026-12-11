JSA.lesson({
  id: 'l9-12',
  title: 'async and await',
  objectives: [
    'Write `async` functions and explain that they always return a promise.',
    'Use `await` to pause inside an async function until a promise settles.',
    'Handle errors from awaited promises with try/catch.',
    'Fetch real data from the internet with `fetch()`, check `response.ok` and read it with `await response.json()`.'
  ],
  explanation: [
    'Promises are brilliant, but long chains of `.then` can get hard to read. **async** and **await** are two keywords that let you write waiting code that reads **top to bottom**, just like normal code. Underneath, they still use promises.',
    'Put `async` in front of a function to make it an **async function**: `async function loadGame() { … }`. An async function **always returns a promise**. If it returns `"hi"`, whoever calls it gets a promise that is fulfilled with `"hi"`. Arrow functions can be async too: `async () => { … }`.',
    'Inside an async function, write `await` in front of a promise: `const reading = await getReading("Oslo");`. This **pauses that function** until the promise settles, then hands you the value, so you can store it in a normal variable. No `.then` needed!',
    'Pausing does **not** freeze the page. While the async function waits, it steps aside and the rest of the program carries on. When the value arrives, the function picks up exactly where it left off.',
    'If the awaited promise is **rejected**, `await` **throws** the error, so we handle it with good old **try/catch** from lesson 9.8. One rule: `await` only works inside an `async` function. Using it in a normal function is a syntax error.',
    'Now for the exciting part: real data from the internet! `fetch(url)` asks a server for something and returns a promise. `const response = await fetch(url);` gives you a **response** object. Check `response.ok` first: it is `true` only when the server says everything went well. Then `const data = await response.json();` reads the body and turns its JSON text into a real object. That is lesson 9.9 in action!',
    'A great free weather service is **Open-Meteo**. It needs no sign-up and no key. This address asks for the current temperature and wind in London: `https://api.open-meteo.com/v1/forecast?latitude=51.5&longitude=-0.12&current=temperature_2m,wind_speed_10m`. The answer contains `data.current.temperature_2m` and `data.current.wind_speed_10m`. Because fetch needs the internet and the weather keeps changing, fetch code never has one fixed output. So for the main example we use a **pretend server** that answers after a short wait, just like a real one.'
  ],
  keyTerms: [
    { term: 'async function', meaning: 'A function marked with `async`. It can use `await` inside, and it always returns a promise.' },
    { term: 'await', meaning: 'Pauses an async function until a promise settles, then gives back its value (or throws its error).' },
    { term: 'fetch()', meaning: 'A built-in function that requests data from a web address and returns a promise of a response.' },
    { term: 'response', meaning: 'The object fetch gives you when the server answers. It has `ok`, `status` and methods like `json()`.' },
    { term: 'response.ok', meaning: '`true` if the server said the request worked (status 200–299), otherwise `false`.' },
    { term: 'API', meaning: 'Application Programming Interface: a way for programs to ask another program (often a server) for data.' }
  ],
  realLife: {
    emoji: '👕',
    title: 'Laundry day',
    text: 'Your instructions say: 1) put the clothes in the washing machine, 2) **wait** until it beeps, 3) hang the clothes up. While the machine runs, you don\'t stand staring at it. You go and do your homework. When it beeps, you come back to **exactly** step 3 and carry on. The instructions still read top to bottom, even though there is waiting in the middle. `async` is the note that says "these instructions include waiting", and `await` is the "wait until it beeps" step. If the machine breaks, you switch to plan B: that is `catch`.'
  },
  visual: [
    {
      type: 'timeline',
      caption: 'What happens, and when, in the weather example',
      events: [
        { label: '0 s', text: '`weatherReport()` starts. `showWeather("Oslo")` prints "Asking about Oslo..." and **pauses** at `await` ⏸️' },
        { label: '0 s', text: 'The paused function steps aside. Normal code carries on: "(The page keeps working while we wait)"' },
        { label: '1 s', text: 'The Oslo reading arrives → showWeather **resumes** and prints it → then asks about Atlantis and pauses again.' },
        { label: '2 s', text: 'The Atlantis promise is rejected → `await` throws → catch prints "Sorry: …" → "Weather report finished".' }
      ]
    },
    {
      type: 'compare',
      caption: 'The same promise, written two ways',
      columns: [
        { title: 'Promises with .then', emoji: '⛓️', points: ['getReading("Oslo").then(…).catch(…)', 'The value arrives inside a callback', 'Errors are handled with .catch', 'Long chains get hard to read'] },
        { title: 'async / await', emoji: '✨', points: ['const reading = await getReading("Oslo");', 'Reads top to bottom like normal code', 'Errors are handled with try/catch', 'Still promises underneath!'] }
      ]
    },
    {
      type: 'steps',
      caption: 'Getting real data with fetch',
      items: [
        { title: 'fetch(url)', text: 'Sends a request across the internet. Gives back a promise straight away.' },
        { title: 'await it → response', text: 'When the server answers, you get a **response** object: the envelope, not the letter yet.' },
        { title: 'Check response.ok', text: '`true` if the server said "all good". If it is `false`, throw an Error with `response.status`.' },
        { title: 'await response.json()', text: 'Reads the body and turns the JSON text into a real object. This takes time too, so await it.' },
        { title: 'Use the data', text: 'For Open-Meteo: `data.current.temperature_2m` and `data.current.wind_speed_10m`.' }
      ]
    }
  ],
  syntax: {
    code: 'async function getData() {\n  try {\n    const value = await somePromise;  // pause here until it settles\n    console.log(value);\n  } catch (error) {\n    console.log("Problem:", error.message);  // runs if it was rejected\n  }\n}\n\n// Fetching JSON from the internet:\nasync function getJSON(url) {\n  const response = await fetch(url);  // ask the server\n  if (!response.ok) {\n    throw new Error(`Server problem: ${response.status}`);\n  }\n  const data = await response.json(); // JSON text → real object\n  return data;\n}',
    notes: [
      '`async` goes in front of `function` (or in front of an arrow function\'s brackets: `async () => { … }`).',
      '`await` only works **inside** an `async` function.',
      'An async function always returns a promise, so callers use `await` or `.then` to get its value.',
      '`fetch` only rejects when the network fails completely. A "404 Not Found" still arrives as a response, which is why we check `response.ok`.'
    ]
  },
  example: {
    title: 'The weather station (with a pretend server)',
    code: `// A pretend server: answers after 1 second, like a real one
function getReading(city) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const readings = {
        Lagos: { temp: 31, wind: 12 },
        Oslo: { temp: -4, wind: 20 },
        Tokyo: { temp: 18, wind: 8 }
      };
      if (readings[city]) {
        resolve(readings[city]);
      } else {
        reject(new Error(\`No weather station in \${city}\`));
      }
    }, 1000);
  });
}

async function showWeather(city) {
  try {
    console.log(\`Asking about \${city}...\`);
    const reading = await getReading(city);
    console.log(\`\${city}: \${reading.temp}°C, wind \${reading.wind} km/h\`);
  } catch (error) {
    console.log("Sorry:", error.message);
  }
}

async function weatherReport() {
  await showWeather("Oslo");
  await showWeather("Atlantis");
  console.log("Weather report finished");
}

weatherReport();
console.log("(The page keeps working while we wait)");`,
    output: `Asking about Oslo...
(The page keeps working while we wait)
Oslo: -4°C, wind 20 km/h
Asking about Atlantis...
Sorry: No weather station in Atlantis
Weather report finished`
  },
  lineByLine: [
    { code: 'function getReading(city) {', explain: 'Our pretend weather server. It returns a promise that settles after 1 second, just like a real server that takes a moment to answer.' },
    { code: 'reject(new Error(`No weather station in ${city}`));', explain: 'For a city it doesn\'t know, the promise is **rejected** with a helpful error.' },
    { code: 'async function showWeather(city) {', explain: '`async` means this function is allowed to use `await` (and it will return a promise).' },
    { code: 'const reading = await getReading(city);', explain: 'The key line. `await` **pauses** showWeather until the promise settles, then puts the value (the reading object) into `reading`. No `.then` needed.' },
    { code: 'console.log(`${city}: ${reading.temp}°C, wind ${reading.wind} km/h`);', explain: 'This line only runs once the reading has arrived, 1 second later. It reads like normal code, even though there was waiting in between.' },
    { code: '} catch (error) {', explain: 'If the promise is rejected, `await` throws and we land here, exactly like a normal try/catch. Atlantis ends up here.' },
    { code: 'await showWeather("Oslo");', explain: 'weatherReport waits for the whole Oslo report to finish before it starts on Atlantis, so they happen one after the other.' },
    { code: 'weatherReport();', explain: 'Starts the report. It runs until its first `await`, then steps aside…' },
    { code: 'console.log("(The page keeps working while we wait)");', explain: '…so this normal line prints **second**, before any weather has arrived. Waiting with await never freezes the rest of the program.' }
  ],
  mistakes: [
    {
      title: 'Using await in a normal function',
      wrong: `function loadLevel() {
  const level = await fetchLevel(); // SyntaxError!
  console.log(level);
}`,
      right: `async function loadLevel() {
  const level = await fetchLevel();
  console.log(level);
}`,
      why: '`await` is only allowed inside a function marked `async`. Without `async`, JavaScript cannot even read the code, so it is a syntax error and nothing runs.'
    },
    {
      title: 'Forgetting await',
      wrong: `async function showScore() {
  const score = getScoreFromServer();
  console.log(score); // Promise { … }
}`,
      right: `async function showScore() {
  const score = await getScoreFromServer();
  console.log(score); // 42
}`,
      why: 'Without `await` you get the **promise** (the receipt), not the value inside it. Put `await` in front, and the function waits for the real value.'
    },
    {
      title: 'Not checking response.ok',
      wrong: `async function getJoke() {
  const response = await fetch("https://example.com/no-such-page");
  const data = await response.json(); // crashes or gives nonsense
  console.log(data.joke);
}`,
      right: `async function getJoke() {
  try {
    const response = await fetch("https://example.com/no-such-page");
    if (!response.ok) {
      throw new Error(\`Server problem: \${response.status}\`);
    }
    const data = await response.json();
    console.log(data.joke);
  } catch (error) {
    console.log("No joke today:", error.message);
  }
}`,
      why: 'fetch is only rejected when the network fails completely. If the page does not exist, the server still **answers**, with status 404 and an error page instead of JSON. `response.ok` is `false` then, so check it and throw a clear error yourself.'
    },
    {
      title: 'Expecting an async function to give back a plain value',
      wrong: `async function getLives() {
  return 3;
}
const lives = getLives();
console.log(lives + 1); // [object Promise]1`,
      right: `async function getLives() {
  return 3;
}
getLives().then((lives) => console.log(lives + 1)); // 4`,
      why: 'An async function **always** returns a promise, even when it returns a simple number. Get the value with `.then`, or with `await` inside another async function.'
    }
  ],
  teacher: {
    overview: 'The big idea: `async`/`await` is a friendlier way to **write** promise code. It reads top to bottom, uses normal variables and normal try/catch, and nothing freezes. Then students meet `fetch`: their first real data from the internet. The "aha": **`await` pauses only its own function**; everything else carries on.',
    script: [
      'Recap: "A promise is a receipt for a result that comes later." Show a `.then` chain from last lesson. Say: "Today we learn to write the same thing so it reads like a normal recipe."',
      'Laundry role-play: one student is an async function with a card: "1. Start the washing machine. 2. AWAIT the beep. 3. Hang up the clothes." At step 2 they sit down, and another student (the rest of the program) keeps doing jobs. When you say "BEEP!", the first student carries on from step 3.',
      'Show the compare visual: the `.then` version and the `await` version of the same thing.',
      'Run the example. Before running, ask: "Which line prints second?" (The "page keeps working" line, because showWeather paused.) Walk through the timeline visual.',
      'Change `"Atlantis"` to `"Tokyo"` and ask them to predict the new output before running it.',
      'Show mistake 2 (forgetting await) live: the console shows `Promise { … }`. Say: "You printed the receipt, not the pizza!"',
      'Fetch time! Run the Open-Meteo code from the challenger section (or practice p8) in the playground. Celebrate: live data from a real weather server. Run it again later in the lesson and compare the numbers.',
      'Walk through the fetch steps visual, then practice questions and the card-collector challenge.'
    ],
    questionsToAsk: [
      'What does an async function always return? (A promise.)',
      'What does await do? (Pauses this async function until the promise settles, then gives you the value.)',
      'Does await freeze the whole page? (No. Only its own function waits; other code keeps running.)',
      'How do you handle a rejected promise when using await? (Wrap it in try/catch.)',
      'Why do we check response.ok after fetch? (fetch still succeeds when the server answers "not found" or "error"; ok tells us if it really worked.)'
    ],
    watchFor: [
      'Using `await` outside an async function.',
      'Forgetting `await` and then printing a promise instead of the value.',
      'Forgetting to `await response.json()`.',
      'Expecting fetch code to give the same output every time. Live data changes, and it needs the internet.'
    ],
    explorerTips: 'Stay with the laundry role-play and the pretend weather server first. Keep one fixed pattern: async function → try → await → catch. Move on to fetch only when that pattern feels comfortable, then run the Open-Meteo code together so the excitement of real data carries them through.',
    challengerTips: 'Compare awaiting one-by-one (slow, in order) with starting several promises and awaiting `Promise.all` (faster, all at once). Let them explore the Open-Meteo JSON: change the latitude and longitude to their own town, or add `daily=temperature_2m_max` to the address. Ask them to write a reusable `getJSON(url)` helper that checks `response.ok`.'
  },
  explorer: {
    analogy: 'Think of **waiting for toast**.\n\n- Your morning plan: 1) put bread in the toaster, 2) **wait** until it pops, 3) spread the butter.\n- `async` is the sticky note on the plan that says "this plan includes waiting".\n- `await` is step 2. You don\'t freeze. You pour your juice and feed the cat (the rest of the program keeps going).\n- When the toast pops (the promise is fulfilled), you come back to step 3 and carry on with the toast in your hand: that is the value `await` gives you.\n- If the toast burns (rejected), you jump to your plan B: cereal! That is `catch`.'
  },
  challenger: {
    deeper: 'Each `await` waits for the previous one to finish, so `await a(); await b();` takes as long as **both** jobs added together. If the jobs don\'t depend on each other, start them all first and wait for them together: `const results = await Promise.all([a(), b()]);`. That only takes as long as the slowest job.\n\nA real fetch needs **two** awaits because the server\'s answer arrives in two parts: first the **headers** (including the status code, like 200 OK or 404 Not Found), which give you the response object; then the **body**, which you read with `response.json()`.\n\nHere is a complete program using the free Open-Meteo weather API (no key needed). Run it in the playground: it needs the internet, and the numbers will be different every time because it is **live** weather.',
    code: `const url = "https://api.open-meteo.com/v1/forecast?latitude=51.5&longitude=-0.12&current=temperature_2m,wind_speed_10m";

async function londonWeather() {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(\`Server problem: \${response.status}\`);
    }
    const data = await response.json();
    const temp = data.current.temperature_2m;
    const wind = data.current.wind_speed_10m;
    console.log(\`London right now: \${temp}°C, wind \${wind} km/h\`);
  } catch (error) {
    console.log("Could not get the weather:", error.message);
  }
}

londonWeather();`,
    output: `London right now: 11.5°C, wind 19.1 km/h`,
    verify: false,
    outputNote: 'Needs the internet. You will see the live temperature and wind for London, so your numbers will be different. With no internet connection, the catch block prints "Could not get the weather:" and the browser\'s error message.'
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'What does an `async` function always give back to whoever calls it?',
      options: ['Exactly the value after return, straight away', 'Nothing (undefined)', 'A promise', 'A copy of the function'],
      answer: 2,
      hints: ['Even `async function f() { return 5; }` does not give back a plain 5.'],
      solution: '**A promise.** Whatever an async function returns is wrapped in a promise. Use `await` (inside another async function) or `.then` to get the value out.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What does this print in the Academy console?',
      code: `async function getNumber() {
  return 7;
}
const result = getNumber();
console.log(result);`,
      options: ['7', 'Promise { … }', 'undefined', 'An error'],
      answer: 1,
      hints: ['What do async functions always return?', 'There is no `await` here, so we never unwrap the value.'],
      solution: 'It prints the **promise**, not 7. The Academy console shows it as `Promise { … }` (a browser console shows something like `Promise {<fulfilled>: 7}`). To get 7, use `getNumber().then(...)` or `await getNumber()` inside an async function.'
    },
    {
      id: 'p3', type: 'predict',
      q: 'What does this print?',
      code: `async function getNumber() {
  return 7;
}
getNumber().then((n) => console.log(n + 1));
console.log("first");`,
      answer: 'first\n8',
      hints: ['Normal code first, `.then` afterwards.', 'The promise is fulfilled with 7. What is 7 + 1?'],
      solution: '`first` is normal code, so it prints first. Then `.then` receives 7 and prints **8**.'
    },
    {
      id: 'p4', type: 'fill',
      q: 'Fill in the blanks so the race start waits 1 second between each message.',
      code: `function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

___ function startRace() {
  console.log("Ready...");
  ___ wait(1000);
  console.log("Steady...");
  await wait(1000);
  console.log("Go! 🏁");
}

startRace();`,
      blanks: [['async'], ['await']],
      output: 'Ready...\nSteady...\nGo! 🏁',
      hints: ['Which keyword must go in front of a function that uses await?', 'Copy what the second wait line does.'],
      solution: '`async function startRace()` allows `await` inside. `await wait(1000);` pauses for 1 second before "Steady...", and the second await pauses again before "Go! 🏁".'
    },
    {
      id: 'p5', type: 'error',
      q: 'This code will not run at all. JavaScript reports a SyntaxError. Why?',
      code: `function fetchLevel() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Lava Caves"), 500);
  });
}

function startGame() {
  const level = await fetchLevel();
  console.log(\`Loading \${level}...\`);
}

startGame();`,
      options: [
        'fetchLevel must return a number.',
        'setTimeout needs 1000, not 500.',
        'The template literal is missing a dollar sign.',
        '`await` can only be used inside a function marked `async`.'
      ],
      answer: 3,
      solutionCode: `function fetchLevel() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Lava Caves"), 500);
  });
}

async function startGame() {
  const level = await fetchLevel();
  console.log(\`Loading \${level}...\`);
}

startGame();`,
      output: 'Loading Lava Caves...',
      hints: ['Look at the function that contains `await`. What is missing in front of it?'],
      solution: '`startGame` uses `await` but is not marked `async`, so the code is a syntax error. Write `async function startGame()` and it prints **Loading Lava Caves...** after half a second.'
    },
    {
      id: 'p6', type: 'code',
      q: 'The robot workshop orders parts with `orderPart(part)`, which returns a promise. Write `async function buildRobot()` that:\n- awaits `orderPart("wheels")` and prints the result,\n- then awaits `orderPart("laser")` and prints the result,\n- uses try/catch so that if an order fails it prints `Workshop:` followed by the error message.',
      starter: 'function orderPart(part) {\n  return new Promise((resolve, reject) => {\n    setTimeout(() => {\n      if (part === "laser") {\n        reject(new Error("laser is out of stock"));\n      } else {\n        resolve(`${part} arrived at the workshop`);\n      }\n    }, 1000);\n  });\n}\n\n// Write async function buildRobot() here\n\n\nbuildRobot();\n',
      solutionCode: `function orderPart(part) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (part === "laser") {
        reject(new Error("laser is out of stock"));
      } else {
        resolve(\`\${part} arrived at the workshop\`);
      }
    }, 1000);
  });
}

async function buildRobot() {
  try {
    const first = await orderPart("wheels");
    console.log(first);
    const second = await orderPart("laser");
    console.log(second);
  } catch (error) {
    console.log("Workshop:", error.message);
  }
}

buildRobot();`,
      check: { output: 'wheels arrived at the workshop\nWorkshop: laser is out of stock' },
      hints: [
        'Start with `async function buildRobot() { try { … } catch (error) { … } }`.',
        'Inside try: `const first = await orderPart("wheels");` then print it. Do the same for the laser.',
        'In catch: `console.log("Workshop:", error.message);`'
      ],
      solution: 'The wheels order is fulfilled after 1 second, so `await` gives back the text and it is printed. The laser order is rejected, so `await` throws and catch prints `Workshop: laser is out of stock`. The second console.log inside try is skipped.'
    },
    {
      id: 'p7', type: 'tf',
      q: 'True or false: while an async function is paused at `await`, the whole web page freezes.',
      answer: false,
      hints: ['Think of the laundry: what do you do while the machine is running?'],
      solution: '**False.** Only that one async function pauses. It steps aside, and the rest of the program (clicks, other code, animations) keeps running. That is the whole point of async code.'
    },
    {
      id: 'p8', type: 'code', verify: false,
      q: '**Real data!** Write `async function getLondonTemp()` that fetches the Open-Meteo address in `url`, checks `response.ok` (throw an Error if it is false), reads the JSON, and prints `London: <temperature>°C` using `data.current.temperature_2m`. Wrap it in try/catch. (Needs the internet. The number changes with the weather!)',
      starter: 'const url = "https://api.open-meteo.com/v1/forecast?latitude=51.5&longitude=-0.12&current=temperature_2m,wind_speed_10m";\n\n// Write async function getLondonTemp() here\n\n\ngetLondonTemp();\n',
      solutionCode: `const url = "https://api.open-meteo.com/v1/forecast?latitude=51.5&longitude=-0.12&current=temperature_2m,wind_speed_10m";

async function getLondonTemp() {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(\`Server problem: \${response.status}\`);
    }
    const data = await response.json();
    console.log(\`London: \${data.current.temperature_2m}°C\`);
  } catch (error) {
    console.log("Could not get the weather:", error.message);
  }
}

getLondonTemp();`,
      hints: [
        'Two awaits: `const response = await fetch(url);` and `const data = await response.json();`',
        'Between them: `if (!response.ok) { throw new Error(...); }`',
        'The temperature is at `data.current.temperature_2m`.'
      ],
      solution: 'fetch asks the Open-Meteo server for the weather. Once the response arrives we check `response.ok`, then `await response.json()` turns the JSON text into an object. The temperature lives at `data.current.temperature_2m`, so it prints something like `London: 11.5°C`. The exact number depends on today\'s weather. If there is no internet, catch prints a friendly message instead of crashing.'
    },
    {
      id: 'p9', type: 'mcq', track: 'explorer',
      q: 'Which keyword must go in front of `function` so that you can use `await` inside it?',
      options: ['await', 'async', 'promise', 'wait'],
      answer: 1,
      hints: ['It is short for *asynchronous*.'],
      solution: '`async`. Writing `async function` makes an async function, which is allowed to use `await` and always returns a promise.'
    },
    {
      id: 'p10', type: 'predict', track: 'explorer',
      q: 'What does this print?',
      code: `async function greet() {
  return "Hello!";
}
greet().then((message) => console.log(message));`,
      answer: 'Hello!',
      hints: ['The async function returns a promise that is fulfilled with "Hello!". What does `.then` receive?'],
      solution: 'It prints **Hello!**. greet returns a promise fulfilled with "Hello!", and `.then` receives that value and prints it.'
    },
    {
      id: 'p11', type: 'predict', track: 'challenger',
      q: 'Two runners start a race. Trace carefully. What is printed?',
      code: `function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function runner(name, ms) {
  console.log(\`\${name} starts\`);
  await wait(ms);
  console.log(\`\${name} finishes\`);
}

runner("Tortoise", 3000);
runner("Hare", 1000);
console.log("Race started!");`,
      answer: 'Tortoise starts\nHare starts\nRace started!\nHare finishes\nTortoise finishes',
      hints: ['Each runner prints "starts" straight away, then pauses at await.', 'Normal code ("Race started!") runs before anyone finishes. Then who has the shorter wait?'],
      solution: 'Both runners print "starts" immediately, then pause at `await`, so `Race started!` comes next. The Hare waits 1 second and the Tortoise 3 seconds, so the Hare finishes first. Two async functions can wait **at the same time**.'
    },
    {
      id: 'p12', type: 'open', track: 'challenger',
      q: 'Kofi says: "If the web address is wrong, fetch will reject and my catch block will handle it, so I don\'t need to check `response.ok`." Explain why he is wrong.',
      hints: ['When does fetch actually reject?', 'What does the server send back for a page that does not exist?'],
      solution: 'fetch only **rejects** when the request could not happen at all, for example when there is no internet. If the address is wrong, the server still **answers**: it sends a response with status 404 (Not Found), and fetch counts that as fulfilled. `response.ok` will be `false`, and the body is usually an error page, not the JSON you wanted, so `response.json()` may fail or give nonsense. Checking `if (!response.ok)` and throwing a clear error (with `response.status`) sends you to the catch block with a helpful message.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Card collector.** `getCard(id)` is a pretend server that returns a promise of a monster card (or rejects if the card does not exist). Write `async function collect(ids)` that:\n- goes through `ids` with a `for...of` loop and **awaits** `getCard` for each one,\n- prints `Got <name>` and adds the card to a `found` array when it works,\n- prints `Skipped: <error message>` when it fails, and carries on with the next id,\n- at the end, prints `Total power: <sum>` using `reduce` on the `found` array.',
    starter: 'function getCard(id) {\n  return new Promise((resolve, reject) => {\n    setTimeout(() => {\n      const cards = {\n        1: { name: "Frost Dragon", power: 90 },\n        2: { name: "Moss Golem", power: 60 },\n        3: { name: "Thunder Owl", power: 75 }\n      };\n      if (cards[id]) {\n        resolve(cards[id]);\n      } else {\n        reject(new Error(`Card ${id} not found`));\n      }\n    }, 500);\n  });\n}\n\n// Write async function collect(ids) here\n\n\ncollect([1, 9, 3]);\n',
    solutionCode: `function getCard(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const cards = {
        1: { name: "Frost Dragon", power: 90 },
        2: { name: "Moss Golem", power: 60 },
        3: { name: "Thunder Owl", power: 75 }
      };
      if (cards[id]) {
        resolve(cards[id]);
      } else {
        reject(new Error(\`Card \${id} not found\`));
      }
    }, 500);
  });
}

async function collect(ids) {
  const found = [];
  for (const id of ids) {
    try {
      const card = await getCard(id);
      console.log(\`Got \${card.name}\`);
      found.push(card);
    } catch (error) {
      console.log("Skipped:", error.message);
    }
  }
  const totalPower = found.reduce((total, card) => total + card.power, 0);
  console.log(\`Total power: \${totalPower}\`);
}

collect([1, 9, 3]);`,
    check: { output: 'Got Frost Dragon\nSkipped: Card 9 not found\nGot Thunder Owl\nTotal power: 165' },
    hints: [
      'Make an empty `found` array first, then loop with `for (const id of ids) { … }`.',
      'Put try/catch **inside** the loop, so one missing card does not stop the others.',
      'Use `for...of`, not `forEach`: `forEach` does not wait for an `await` inside its callback, but a `for...of` loop inside an async function does.',
      'After the loop: `found.reduce((total, card) => total + card.power, 0)`.'
    ],
    solution: 'The `for...of` loop awaits each card one at a time. Cards 1 and 3 exist, so they are printed and pushed into `found`; card 9 is rejected, so catch prints `Skipped: Card 9 not found` and the loop carries on. Finally reduce adds the powers: 90 + 75 = **165**.'
  },
  quiz: [
    {
      q: 'What does an async function always return?',
      options: ['A number', 'A promise', 'A string', 'Nothing'],
      answer: 1,
      hint: 'Even if it returns 5, the caller does not get a plain 5.',
      explain: 'An async function always returns a promise. Its return value becomes the promise\'s fulfilled value.'
    },
    {
      q: 'Where can you use `await`?',
      options: ['Anywhere, in any code', 'Only inside loops', 'Only inside if statements', 'Inside an async function'],
      answer: 3,
      hint: 'It needs a special keyword on the function around it.',
      explain: '`await` only works inside a function marked `async`. Anywhere else it is a syntax error.'
    },
    {
      q: 'How do you handle a rejected promise when you use await?',
      options: ['With an if statement', 'By awaiting it twice', 'With try/catch around the await', 'You can\'t: it always crashes'],
      answer: 2,
      hint: 'A rejected promise makes await throw an error.',
      explain: 'When the promise is rejected, `await` throws, so a try/catch around it catches the error.'
    },
    {
      q: 'In what order are the letters printed?',
      code: 'async function go() {\n  console.log("B");\n  await new Promise((resolve) => setTimeout(resolve, 100));\n  console.log("D");\n}\nconsole.log("A");\ngo();\nconsole.log("C");',
      options: ['A, B, C, D', 'A, C, B, D', 'B, A, C, D', 'A, B, D, C'],
      answer: 0,
      hint: 'An async function runs normally until its first await.',
      explain: 'A prints first. go() runs straight away and prints B, then pauses at await. The normal code continues and prints C. After 100 ms, go resumes and prints D.'
    },
    {
      q: 'What does `await response.json()` do?',
      options: ['Sends JSON to the server', 'Reads the response body and turns the JSON text into a real object', 'Checks if the internet is switched on', 'Prints the response in the console'],
      answer: 1,
      hint: 'Remember JSON.parse from lesson 9.9.',
      explain: '`response.json()` reads the body of the server\'s answer and parses the JSON text into a real object. It takes time, so we await it.'
    }
  ],
  flashcards: [
    { front: 'What does the async keyword do?', back: 'Makes an async function: it can use await, and it always returns a promise.' },
    { front: 'What does await do?', back: 'Pauses the async function until the promise settles, then gives you its value (or throws its error).' },
    { front: 'How do you catch errors with await?', back: 'Wrap the await in try/catch.' },
    { front: 'The fetch pattern?', back: 'const response = await fetch(url); check response.ok; const data = await response.json();' }
  ],
  summary: [
    '`async` functions can use `await`, and they always return a promise.',
    '`await` pauses **only its own function** until a promise settles. The rest of the page keeps running.',
    'A rejected promise makes `await` throw, so use try/catch.',
    '`fetch(url)` gets data from the internet: check `response.ok`, then `await response.json()` to get a real object.',
    'Open-Meteo is a free weather API that needs no key. Live data changes, so fetch output is different every time.'
  ]
});
