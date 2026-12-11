JSA.lesson({
  id: 'l9-11',
  title: 'Promises',
  objectives: [
    'Explain why some code **finishes later** (asynchronous code) and what a promise is.',
    'Create a promise with `new Promise((resolve, reject) => { … })` and `setTimeout`.',
    'React to a promise with `.then`, `.catch` and `.finally`.',
    'Name the three states of a promise: pending, fulfilled and rejected.',
    'Predict the order of console messages when normal code and promises are mixed.'
  ],
  explanation: [
    'So far, every line of code finished before the next line started. That is called **synchronous** code. But some jobs take time: downloading data from the internet, loading a picture, or waiting for a timer. If JavaScript stood still and waited, the whole page would **freeze**: no clicking, no scrolling, nothing.',
    'So JavaScript does something clever: it **starts** the slow job, **carries on** with the rest of the code, and deals with the result **later**, when it is ready. Code that finishes later is called **asynchronous** (or *async* for short).',
    'You may have met `setTimeout(callback, ms)` already: it runs a function later, after `ms` milliseconds (1000 ms = 1 second). In this lesson we use it to pretend that a job takes time, like an oven baking a cake.',
    'A **promise** is an object that stands for a result that is not ready yet, like the receipt you get when you order a pizza. It is always in one of three **states**: **pending** (still waiting), **fulfilled** (it worked, and here is the value) or **rejected** (it failed, and here is the error). Once a promise is fulfilled or rejected it is **settled**, and it never changes again.',
    'To make one, write `new Promise((resolve, reject) => { … })`. The function you pass in runs **straight away**. Inside it, start the slow job. When it succeeds, call `resolve(value)`. If it fails, call `reject(new Error("..."))`. JavaScript hands you `resolve` and `reject` as ready-made functions.',
    'To use the result, attach handlers: `.then((value) => …)` runs if the promise is fulfilled, `.catch((error) => …)` runs if it is rejected, and `.finally(() => …)` runs either way. You can chain them one after another.',
    'The order rule: JavaScript **always finishes the normal code first**. `.then` callbacks wait in a queue until that is done, even if the promise is already fulfilled. That is why lines written *after* the promise code often print *before* the `.then` messages.'
  ],
  keyTerms: [
    { term: 'synchronous', meaning: 'Code that runs one line at a time, each line finishing before the next starts.' },
    { term: 'asynchronous', meaning: 'Code that starts a job now and finishes it later, while other code keeps running.' },
    { term: 'promise', meaning: 'An object that stands for a result that will be ready later (or might fail).' },
    { term: 'pending / fulfilled / rejected', meaning: 'The three states of a promise: still waiting / it worked / it failed.' },
    { term: 'resolve / reject', meaning: 'Functions you call inside a promise to say "it worked, here is the value" or "it failed, here is the error".' },
    { term: '.then / .catch / .finally', meaning: 'Methods that attach code to run when a promise is fulfilled, rejected, or settled either way.' }
  ],
  realLife: {
    emoji: '🍕',
    title: 'Ordering a pizza',
    text: 'When you order a pizza, you don\'t get the pizza straight away. You get a **receipt with an order number**: that is the promise. You don\'t stand frozen at the counter. You go and play a game (the rest of your code keeps running). While the pizza cooks, the order is **pending**. Later, either the pizza arrives (**fulfilled**, so `.then` you eat it), or the shop rings to say they ran out of cheese (**rejected**, so `.catch` you make a sandwich instead). Either way, you clear the table afterwards: that is `.finally`.'
  },
  visual: [
    {
      type: 'timeline',
      caption: 'What happens, and when, in the bakery example',
      events: [
        { label: '0 s', text: 'Both cakes go in the oven. Both promises are **pending** ⏳' },
        { label: '0 s', text: 'Normal code carries on: "Serving other customers while we wait..." prints straight away.' },
        { label: '1 s', text: 'The broccoli timer ends → `reject(...)` → that promise is **rejected** ❌ → `.catch` runs.' },
        { label: '2 s', text: 'The chocolate timer ends → `resolve(...)` → that promise is **fulfilled** ✅ → `.then` runs, then `.finally`.' }
      ]
    },
    {
      type: 'cards',
      caption: 'The three states of a promise',
      items: [
        { emoji: '⏳', title: 'Pending', text: 'Still waiting. The pizza is in the oven.' },
        { emoji: '✅', title: 'Fulfilled', text: '`resolve(value)` was called. The pizza arrived! `.then` receives the value.' },
        { emoji: '❌', title: 'Rejected', text: '`reject(error)` was called. The oven broke! `.catch` receives the error.' }
      ]
    }
  ],
  syntax: {
    code: 'const promise = new Promise((resolve, reject) => {\n  // start a slow job here...\n  // if it works:  resolve(value);\n  // if it fails:  reject(new Error("what went wrong"));\n});\n\npromise\n  .then((value) => { /* runs if fulfilled */ })\n  .catch((error) => { /* runs if rejected */ })\n  .finally(() => { /* runs either way */ });',
    notes: [
      'The function inside `new Promise(...)` runs **immediately**. Only the `.then`, `.catch` and `.finally` callbacks wait.',
      'Call `resolve` **or** `reject` exactly once. A promise that never calls either stays pending forever.',
      'Always reject with an `Error` object, so `.catch` can read `error.message`.',
      'Give `.then`, `.catch` and `.finally` a **function** (usually an arrow function), not the result of calling one.'
    ]
  },
  example: {
    title: 'The bakery oven',
    code: `function bakeCake(flavour, seconds) {
  return new Promise((resolve, reject) => {
    console.log(\`Oven on: \${flavour} cake...\`);
    setTimeout(() => {
      if (flavour === "broccoli") {
        reject(new Error("Nobody wants a broccoli cake!"));
      } else {
        resolve(\`Your \${flavour} cake is ready 🎂\`);
      }
    }, seconds * 1000);
  });
}

console.log("Bakery opens");

bakeCake("chocolate", 2)
  .then((message) => {
    console.log(message);
  })
  .catch((error) => {
    console.log("Problem:", error.message);
  })
  .finally(() => {
    console.log("Chocolate order finished");
  });

bakeCake("broccoli", 1)
  .then((message) => {
    console.log(message);
  })
  .catch((error) => {
    console.log("Problem:", error.message);
  });

console.log("Serving other customers while we wait...");`,
    output: `Bakery opens
Oven on: chocolate cake...
Oven on: broccoli cake...
Serving other customers while we wait...
Problem: Nobody wants a broccoli cake!
Your chocolate cake is ready 🎂
Chocolate order finished`
  },
  lineByLine: [
    { code: 'return new Promise((resolve, reject) => {', explain: '`bakeCake` hands back a promise straight away, like a receipt. The arrow function inside runs **immediately**.' },
    { code: 'console.log(`Oven on: ${flavour} cake...`);', explain: 'This runs right now, while the promise is being made, so both "Oven on" messages print at the very start.' },
    { code: 'setTimeout(() => { … }, seconds * 1000);', explain: 'Start the "baking". The arrow function will run after 2 seconds (chocolate) or 1 second (broccoli). Until then, the promise is **pending**.' },
    { code: 'reject(new Error("Nobody wants a broccoli cake!"));', explain: 'For broccoli the job fails, so the promise becomes **rejected** with this error.' },
    { code: 'resolve(`Your ${flavour} cake is ready 🎂`);', explain: 'For any other flavour the job works: the promise is **fulfilled**, and this text becomes its value.' },
    { code: '.then((message) => { console.log(message); })', explain: 'Runs only if the promise is fulfilled. `message` is exactly the value that was passed to `resolve`.' },
    { code: '.catch((error) => { console.log("Problem:", error.message); })', explain: 'Runs only if the promise is rejected. `error` is the Error object that was passed to `reject`.' },
    { code: '.finally(() => { console.log("Chocolate order finished"); })', explain: 'Runs after the promise settles, whether it worked or not. Perfect for "all done" messages.' },
    { code: 'console.log("Serving other customers while we wait...");', explain: 'The last line of normal code prints **before** either cake is ready. JavaScript did not wait! Notice too that broccoli (1 second) finishes before chocolate (2 seconds), even though chocolate was ordered first.' }
  ],
  mistakes: [
    {
      title: 'Expecting the value straight away',
      wrong: `let result = "not ready";
const download = new Promise((resolve) => {
  setTimeout(() => resolve("song.mp3"), 1000);
});
download.then((file) => {
  result = file;
});
console.log(result); // not ready`,
      right: `const download = new Promise((resolve) => {
  setTimeout(() => resolve("song.mp3"), 1000);
});
download.then((file) => {
  console.log(file); // song.mp3
});`,
      why: 'The last console.log runs straight away, a whole second **before** the promise is fulfilled, so `result` has not changed yet. Use the value **inside** `.then`, which runs when the value is actually ready.'
    },
    {
      title: 'Forgetting to call resolve or reject',
      wrong: `const homework = new Promise((resolve, reject) => {
  console.log("Doing homework...");
});
homework.then(() => console.log("Done!")); // never prints`,
      right: `const homework = new Promise((resolve, reject) => {
  console.log("Doing homework...");
  setTimeout(() => resolve(), 1000);
});
homework.then(() => console.log("Done!"));`,
      why: 'A promise stays **pending forever** unless you call `resolve` or `reject`. `.then` is waiting for a signal that never comes, so nothing happens, and there is not even an error to help you.'
    },
    {
      title: 'No .catch for a promise that can fail',
      wrong: `const order = new Promise((resolve, reject) => {
  reject(new Error("Sold out"));
});
order.then((item) => console.log(item));
// Uncaught (in promise) Error: Sold out`,
      right: `const order = new Promise((resolve, reject) => {
  reject(new Error("Sold out"));
});
order
  .then((item) => console.log(item))
  .catch((error) => console.log("Sorry:", error.message));`,
      why: 'If a promise is rejected and nothing catches it, the browser shows an "Uncaught (in promise)" error. Any promise that might fail needs a `.catch`, just like risky code needs try/catch.'
    },
    {
      title: 'Calling a function instead of passing one to .then',
      wrong: `const timer = new Promise((resolve) => {
  setTimeout(() => resolve(), 2000);
});
timer.then(console.log("Time is up!")); // prints straight away!`,
      right: `const timer = new Promise((resolve) => {
  setTimeout(() => resolve(), 2000);
});
timer.then(() => console.log("Time is up!"));`,
      why: '`.then` needs a **function** that it can call later. `console.log("Time is up!")` runs immediately, and only its result (`undefined`) is handed to `.then`. Wrap it in an arrow function so it waits for the promise.'
    }
  ],
  teacher: {
    overview: 'The big idea: some jobs finish **later**, and JavaScript does not wait for them. A promise is a placeholder for a future result, with three states. The "aha" is the order rule: **all the normal code runs first; `.then` callbacks run afterwards**. A student who can correctly predict the order of the logs in the bakery example has understood promises.',
    script: [
      'Role-play the pizza order. You are the pizza shop. A student "orders" and gets a paper receipt (the promise). Ask them to draw a star while they wait. After a bit, hand them a slip saying 🍕 (resolve), or, another time, "No cheese left!" (reject).',
      'Say: "The receipt is the promise. While you wait it is **pending**. When the pizza arrives it is **fulfilled**. If the shop cancels, it is **rejected**." Show the three state cards.',
      'Type `setTimeout(() => console.log("B"), 1000); console.log("A");` and ask: "Which prints first?" Run it. Say: "JavaScript does not wait. It starts the timer and carries on."',
      'Open the example. Before running, ask them to write the 7 output lines on paper in the order they expect. Run it and compare. Use the timeline visual to explain surprises: broccoli beats chocolate, and "Serving other customers" comes before both cakes.',
      'Change `"broccoli"` to `"lemon"` and run again. Ask: "What changed, and why?"',
      'Show mistake 1 ("not ready"). Say: "You can\'t eat the receipt! If you want the pizza, wait for it in .then."',
      'Do practice p2 (the 1, 2, 4, 3 puzzle) together: the function inside `new Promise` runs straight away, but `.then` always waits until the normal code has finished.',
      'Practice questions, then the delivery challenge.'
    ],
    questionsToAsk: [
      'What are the three states of a promise? (Pending, fulfilled, rejected.)',
      'Which method runs when a promise is fulfilled? Rejected? Either way? (.then, .catch, .finally)',
      'Why doesn\'t JavaScript just wait for slow jobs? (The page would freeze.)',
      'Does the function inside `new Promise(...)` run straight away or later? (Straight away. Only the handlers wait.)',
      'If a promise is already fulfilled, does `.then` run before the next line of normal code? (No. Normal code always finishes first.)'
    ],
    watchFor: [
      'Expecting a promise\'s value to be available on the very next line.',
      'Thinking the code inside `new Promise(...)` waits. It runs immediately.',
      'Writing `.then(console.log("x"))` instead of `.then(() => console.log("x"))`.',
      'Forgetting `.catch`, or forgetting to call resolve/reject at all.'
    ],
    explorerTips: 'Act out the pizza order several times, with and without a cancellation, before touching code. Use timers with very different delays (1 second vs 3 seconds) so the order is easy to see. For each example, draw a two-column table on paper: "now" and "later", and sort each console.log into a column before running.',
    challengerTips: 'Explore chaining (each `.then` returns a new promise; practice p10), errors thrown inside `.then` (p11), and `Promise.all` (the challenger example). Ask them to explain the job queue in their own words: promise callbacks wait until the current code has completely finished.'
  },
  explorer: {
    analogy: 'Think of planting a **seed**.\n\n- You plant it and stick a little **label** in the pot. That label is the promise: it stands for a flower that is not here yet.\n- While it grows, the promise is **pending**. You don\'t stare at the pot all day: you go and do other things (the rest of your code).\n- One day the flower blooms: **fulfilled**! `.then` is you smelling the flower.\n- Or the seed never comes up: **rejected**. `.catch` is you planting something else instead.\n- `.finally` is watering the garden, which you do either way.'
  },
  challenger: {
    deeper: 'Every `.then` gives back a **brand-new promise**, which is why you can chain them. Whatever a `.then` callback **returns** becomes the value for the next `.then`. If a callback **throws** an error, JavaScript skips the following `.then`s and jumps to the next `.catch`, just like try/catch.\n\nWhy do `.then` callbacks always wait until the normal code has finished? JavaScript keeps a to-do list called the **job queue**. When a promise settles, its callbacks are added to the queue, and JavaScript only looks at the queue once the current code has completely finished.\n\nTo wait for several promises at once, use `Promise.all([p1, p2, …])`. It is fulfilled with an **array of all the values** (in the same order you listed the promises, not the order they finished) once every promise is fulfilled, or it is rejected as soon as any one of them fails.',
    code: `function roll(player, seconds, score) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(\`\${player} rolled \${score}\`);
      resolve(score);
    }, seconds * 1000);
  });
}

Promise.all([roll("Kofi", 2, 5), roll("Lina", 1, 3), roll("Sam", 3, 6)])
  .then((scores) => {
    console.log("All rolls:", scores);
    const total = scores.reduce((sum, s) => sum + s, 0);
    console.log(\`Team total: \${total}\`);
  });`,
    output: `Lina rolled 3
Kofi rolled 5
Sam rolled 6
All rolls: [5, 3, 6]
Team total: 14`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'What are the three states a promise can be in?',
      options: ['pending, fulfilled, rejected', 'waiting, done, broken', 'start, middle, end', 'loading, loaded, crashed'],
      answer: 0,
      hints: ['Think of the pizza order: still cooking, arrived, or cancelled.'],
      solution: '**Pending** (still waiting), **fulfilled** (it worked, with a value) and **rejected** (it failed, with an error). Once it is fulfilled or rejected, it never changes again.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'Careful! What does this print?',
      code: `console.log("1");
const p = new Promise((resolve) => {
  console.log("2");
  resolve("3");
});
p.then((value) => console.log(value));
console.log("4");`,
      options: ['1\n2\n3\n4', '1\n2\n4\n3', '1\n4\n2\n3', '2\n1\n4\n3'],
      answer: 1,
      hints: ['Does the function inside `new Promise(...)` run now or later?', 'Even an already-fulfilled promise makes `.then` wait until the normal code is finished.'],
      solution: '`1` prints first. The function inside the promise runs **straight away**, so `2` comes next. `resolve("3")` fulfils the promise, but the `.then` callback must wait for the normal code to finish, so `4` prints before `3`. Order: 1, 2, 4, 3.'
    },
    {
      id: 'p3', type: 'predict',
      q: 'Two timers, two promises. What does this print?',
      code: `const slow = new Promise((resolve) => {
  setTimeout(() => resolve("slow"), 2000);
});
const quick = new Promise((resolve) => {
  setTimeout(() => resolve("quick"), 500);
});
slow.then((v) => console.log(v));
quick.then((v) => console.log(v));
console.log("waiting...");`,
      answer: 'waiting...\nquick\nslow',
      hints: ['Normal code first: which console.log is not inside a `.then`?', 'Then the promises print in the order they are **fulfilled**, not the order they were written.'],
      solution: '`waiting...` is normal code, so it prints first. After 0.5 seconds `quick` is fulfilled and prints; after 2 seconds `slow` prints. Promises finish in time order, not in the order you wrote them.'
    },
    {
      id: 'p4', type: 'fill',
      q: 'Fill in the blanks so the promise is fulfilled with `"heads"` and the value is printed.',
      code: `const coinFlip = new Promise((___, reject) => {
  ___("heads");
});
coinFlip.___((side) => console.log(side));`,
      blanks: [['resolve'], ['resolve'], ['then']],
      output: 'heads',
      hints: ['The first parameter is the "it worked" function. Call it with the value.', 'Which method runs when a promise is fulfilled?'],
      solution: 'Name the first parameter `resolve`, call `resolve("heads")` to fulfil the promise, and use `.then` to receive the value. It prints **heads**.'
    },
    {
      id: 'p5', type: 'error',
      q: 'This shows an "Uncaught (in promise) Error: Out of stock" message after 1 second. What is wrong?',
      code: `const order = new Promise((resolve, reject) => {
  setTimeout(() => reject(new Error("Out of stock")), 1000);
});
order.then((item) => console.log("Got", item));`,
      options: [
        'setTimeout cannot be used inside a promise.',
        '`reject` should be renamed to `resolve`.',
        'The promise is rejected but nothing catches it, so the error is never handled.',
        '`.then` must be written before `new Promise`.'
      ],
      answer: 2,
      solutionCode: `const order = new Promise((resolve, reject) => {
  setTimeout(() => reject(new Error("Out of stock")), 1000);
});
order
  .then((item) => console.log("Got", item))
  .catch((error) => console.log("Sorry:", error.message));`,
      output: 'Sorry: Out of stock',
      hints: ['`.then` only runs when a promise is fulfilled. Which method handles a rejection?'],
      solution: 'The promise is **rejected**, and `.then` ignores rejections. With no `.catch`, the error is "uncaught". Add `.catch((error) => console.log("Sorry:", error.message))` and it prints **Sorry: Out of stock**.'
    },
    {
      id: 'p6', type: 'code',
      q: 'Make a promise called `homework` that is fulfilled with the text `"Homework done!"` after **1.5 seconds**. Use `.then` to print the value, and `.finally` to print `Time to play`.',
      starter: '// 1. Make the homework promise (use setTimeout with 1500)\n\n// 2. Use .then to print the value and .finally to print "Time to play"\n',
      solutionCode: `const homework = new Promise((resolve) => {
  setTimeout(() => {
    resolve("Homework done!");
  }, 1500);
});

homework
  .then((message) => console.log(message))
  .finally(() => console.log("Time to play"));`,
      check: { output: 'Homework done!\nTime to play' },
      hints: [
        'Inside `new Promise((resolve) => { … })`, use `setTimeout(() => { resolve("Homework done!"); }, 1500);`',
        'Chain them: `homework.then(…).finally(…)`, and give each one an arrow function.'
      ],
      solution: 'The promise is pending for 1.5 seconds, then `resolve("Homework done!")` fulfils it. `.then` prints the value, and `.finally` runs afterwards and prints `Time to play`.'
    },
    {
      id: 'p7', type: 'tf',
      q: 'True or false: `.then` callbacks run before the normal lines of code written below them.',
      answer: false,
      hints: ['Remember the order rule: what does JavaScript always finish first?'],
      solution: '**False.** JavaScript always finishes the normal (synchronous) code first. `.then` callbacks run afterwards, even if the promise was already fulfilled.'
    },
    {
      id: 'p8', type: 'mcq', track: 'explorer',
      q: 'Which method runs when a promise is **rejected**?',
      options: ['.then()', '.catch()', 'Only .finally()', '.resolve()'],
      answer: 1,
      hints: ['When something goes wrong, you need to *catch* it.'],
      solution: '`.catch()` runs when a promise is rejected, and receives the error. (`.finally()` runs too, but it runs either way, not only on rejection.)'
    },
    {
      id: 'p9', type: 'predict', track: 'explorer',
      q: 'What does this print?',
      code: `const alarm = new Promise((resolve) => {
  setTimeout(() => resolve("Wake up! ⏰"), 3000);
});
alarm.then((message) => console.log(message));
console.log("Zzz...");`,
      answer: 'Zzz...\nWake up! ⏰',
      hints: ['Which console.log is normal code, and which has to wait 3 seconds?'],
      solution: '`Zzz...` prints straight away because it is normal code. 3 seconds later the alarm promise is fulfilled and `.then` prints `Wake up! ⏰`.'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger',
      q: 'Each `.then` passes its return value to the next one. What does this print?',
      code: `new Promise((resolve) => resolve(2))
  .then((n) => n * 10)
  .then((n) => {
    console.log(n);
    return n + 5;
  })
  .then((n) => console.log(n));

console.log("first!");`,
      answer: 'first!\n20\n25',
      hints: ['Normal code first.', 'The first `.then` returns 2 × 10. The second prints that, then returns it plus 5.'],
      solution: '`first!` is normal code, so it prints first. Then the chain runs: 2 → `n * 10` returns **20** → printed, and 20 + 5 returned → **25** printed. Whatever a `.then` returns becomes the next `.then`\'s value.'
    },
    {
      id: 'p11', type: 'predict', track: 'challenger',
      q: 'An error is thrown inside a `.then`. What does this print?',
      code: `new Promise((resolve) => resolve("map"))
  .then((item) => {
    throw new Error(\`Lost the \${item}\`);
  })
  .then(() => console.log("Treasure found"))
  .catch((error) => console.log(error.message))
  .finally(() => console.log("Expedition over"));`,
      answer: 'Lost the map\nExpedition over',
      hints: ['When a `.then` throws, the chain jumps ahead to the next `.catch`.', 'Is "Treasure found" ever reached?'],
      solution: 'The first `.then` throws, so the chain becomes rejected. The next `.then` ("Treasure found") is **skipped**, `.catch` prints `Lost the map`, and `.finally` prints `Expedition over`.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Parcel tracker.** Write a function `delivery(item, seconds)` that returns a promise. After `seconds` seconds it should:\n- **reject** with `new Error("<item> is too far away")` if `seconds` is more than 5,\n- otherwise **resolve** with the text `<item> delivered`.\n\nThe `track` function and the calls are already in the starter. Think about the order the messages will appear!',
    starter: 'function delivery(item, seconds) {\n  // return a new Promise that uses setTimeout\n}\n\nfunction track(item, seconds) {\n  delivery(item, seconds)\n    .then((message) => console.log(message))\n    .catch((error) => console.log("Failed:", error.message));\n}\n\ntrack("Football", 3);\ntrack("Robot kit", 8);\ntrack("Comic", 1);\nconsole.log("Orders sent");\n',
    solutionCode: `function delivery(item, seconds) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (seconds > 5) {
        reject(new Error(\`\${item} is too far away\`));
      } else {
        resolve(\`\${item} delivered\`);
      }
    }, seconds * 1000);
  });
}

function track(item, seconds) {
  delivery(item, seconds)
    .then((message) => console.log(message))
    .catch((error) => console.log("Failed:", error.message));
}

track("Football", 3);
track("Robot kit", 8);
track("Comic", 1);
console.log("Orders sent");`,
    check: { output: 'Orders sent\nComic delivered\nFootball delivered\nFailed: Robot kit is too far away' },
    hints: [
      'Start with `return new Promise((resolve, reject) => { … });`',
      'Inside, use `setTimeout(() => { … }, seconds * 1000);` and an if/else that calls either `reject(new Error(...))` or `resolve(...)`.',
      'Order check: normal code first, then the parcels in order of time: 1 s, 3 s, 8 s.'
    ],
    solution: '`delivery` returns a promise that waits `seconds * 1000` milliseconds, then either rejects (too far) or resolves (delivered). `Orders sent` prints first because it is normal code. Then the parcels settle in time order: Comic (1 s), Football (3 s), and finally the Robot kit is rejected after 8 s, so `.catch` prints `Failed: Robot kit is too far away`.'
  },
  quiz: [
    {
      q: 'What is a promise?',
      options: ['A function that runs twice', 'An object that stands for a result that will be ready later', 'A special kind of loop', 'A way to make code run faster'],
      answer: 1,
      hint: 'Think of the pizza receipt.',
      explain: 'A promise is a placeholder for a future result. It starts pending and later becomes fulfilled (with a value) or rejected (with an error).'
    },
    {
      q: 'In what order are the letters printed?',
      code: 'console.log("A");\nconst p = new Promise((resolve) => resolve());\np.then(() => console.log("B"));\nconsole.log("C");',
      options: ['A, B, C', 'B, A, C', 'C, A, B', 'A, C, B'],
      answer: 3,
      hint: 'Normal code always finishes before any `.then` runs.',
      explain: 'A and C are normal code, so they print first. Even though the promise is already fulfilled, B has to wait until the normal code is finished.'
    },
    {
      q: 'While a promise is still waiting, what state is it in?',
      options: ['fulfilled', 'rejected', 'pending', 'finished'],
      answer: 2,
      hint: 'It means "not decided yet".',
      explain: 'A promise is pending until `resolve` or `reject` is called.'
    },
    {
      q: 'When does `.finally()` run?',
      options: ['Whether the promise was fulfilled or rejected', 'Only if it was fulfilled', 'Only if it was rejected', 'Before the promise starts'],
      answer: 0,
      hint: 'Like the bow at the end of a show.',
      explain: '`.finally()` runs once the promise has settled, whether it worked or failed.'
    },
    {
      q: 'Inside `new Promise((resolve, reject) => { … })`, how do you say "it failed"?',
      options: ['return false;', 'reject(new Error("..."));', 'resolve("failed");', 'console.error("failed");'],
      answer: 1,
      hint: 'Use the second function JavaScript hands you.',
      explain: 'Calling `reject(new Error("..."))` makes the promise rejected, so `.catch` runs with that error.'
    }
  ],
  flashcards: [
    { front: 'What is a promise?', back: 'An object that stands for a result that will be ready later (or might fail).' },
    { front: 'The three states of a promise?', back: 'Pending (waiting), fulfilled (worked), rejected (failed).' },
    { front: 'What do .then, .catch and .finally do?', back: '.then runs if fulfilled, .catch runs if rejected, .finally runs either way.' },
    { front: 'Which runs first: normal code or .then callbacks?', back: 'Normal code always finishes first. .then callbacks run afterwards.' }
  ],
  summary: [
    'Some jobs finish **later** (timers, downloads). JavaScript starts them and carries on, so the page never freezes.',
    'A **promise** stands for a future result: it is **pending**, then becomes **fulfilled** or **rejected**.',
    'Make one with `new Promise((resolve, reject) => { … })`: call `resolve(value)` when it works and `reject(new Error(...))` when it fails.',
    'React with `.then` (success), `.catch` (failure) and `.finally` (either way).',
    'Normal code always runs first; `.then` callbacks run afterwards, even if the promise is already fulfilled.'
  ]
});
