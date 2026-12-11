JSA.lesson({
  id: 'l9-5',
  title: 'Callbacks',
  objectives: [
    'Explain that a function is a value that can be stored in a variable and passed around.',
    'Pass a function into another function as a **callback**, and call it inside that function.',
    'Recognise `forEach` and `setTimeout` as functions that take callbacks, and predict the order things happen with `setTimeout`.',
    'Choose between a named callback and an anonymous arrow function.'
  ],
  explanation: [
    'You know that variables can hold numbers, strings, arrays and objects. Here is a surprise: they can hold **functions** too. In JavaScript a function is a **value**, just like the number 7. You can store it in a variable, put it in an array, or pass it into another function as an argument.',
    'The secret is in the brackets. `feed` without brackets means **the function itself**, like a recipe card you can hand to someone. `feed("Biscuit")` with brackets means **run it now**. When you want to hand a function over for something else to use later, leave the brackets off.',
    'A **callback** is a function that you pass into another function, so that the other function can **call it back** when it is ready. In `careFor("Biscuit", feed)`, `feed` is the callback. Inside `careFor`, the parameter `task` now holds the feed function, so writing `task(pet)` runs it.',
    'Why bother? Because it lets one function do many different jobs. `careFor` does the part that is always the same (printing "Caring for…"), and the callback decides the part that changes: feeding, walking or brushing. A function that takes another function as an argument is called a **higher-order function**.',
    'You have already used one! `pets.forEach(…)` takes a callback and calls it once for every item, passing the item in. You can give it a **named** function, as in `pets.forEach(feed)`, or an **anonymous** arrow function (one with no name) written right there: `pets.forEach((pet) => console.log(pet))`. Named callbacks are best when you reuse them or they are long. Anonymous ones are handy for short, one-off jobs.',
    '`setTimeout(callback, milliseconds)` is a built-in function that runs your callback **once, later**, after a delay. 1000 milliseconds is 1 second. Here is the important part: JavaScript does **not** wait at the `setTimeout` line. It books the callback for later and carries straight on with the next lines. Code that finishes later while the rest of the program keeps going is called **asynchronous**. You will meet much more of it later in this level.'
  ],
  keyTerms: [
    { term: 'callback', meaning: 'A function passed into another function as an argument, so that the other function can run it when it is ready.' },
    { term: 'function value', meaning: 'The idea that a function can be treated like any other value: stored in a variable, put in an array or passed around.' },
    { term: 'higher-order function', meaning: 'A function that takes another function as an argument (or returns one), like `forEach` or `setTimeout`.' },
    { term: 'anonymous function', meaning: 'A function with no name, often an arrow function written straight inside a call.' },
    { term: 'setTimeout', meaning: 'A built-in function that runs a callback once, after a delay given in milliseconds.' },
    { term: 'millisecond', meaning: 'One thousandth of a second. 1000 milliseconds (ms) = 1 second.' },
    { term: 'asynchronous', meaning: 'Describes code that finishes later, while the rest of the program carries on without waiting.' }
  ],
  realLife: {
    emoji: '🐶',
    title: 'The pet shelter call-back',
    text: 'You visit a pet shelter hoping to adopt a puppy, but none are ready yet. The volunteer says: *"Leave your phone number and we will call you back when one is ready."* You hand over your number and go home. You do not stand at the desk waiting all day. Later, when a puppy is ready, the shelter uses your number to call you. That is a callback: you hand over a function now, and it is run later, when the moment is right.'
  },
  visual: [
    {
      type: 'compare',
      caption: 'The bracket rule: handing a function over vs. running it now',
      columns: [
        {
          title: 'feed (no brackets)',
          emoji: '📇',
          points: [
            'The function itself, like a recipe card.',
            'Nothing happens yet.',
            'Use this when passing a callback: `careFor("Biscuit", feed)`.'
          ]
        },
        {
          title: 'feed() (with brackets)',
          emoji: '🍳',
          points: [
            'Run the function right now.',
            'You get back whatever it returns (often `undefined`).',
            'Use this when you want it to happen immediately.'
          ]
        }
      ]
    },
    {
      type: 'steps',
      caption: 'What happens when we run careFor("Pepper", walk)',
      items: [
        { title: 'Call careFor', text: '`pet` gets "Pepper", and `task` gets the **walk function itself**.' },
        { title: 'The shared part', text: 'careFor prints *Caring for Pepper...*' },
        { title: 'task(pet)', text: 'careFor calls the callback. Because `task` IS walk, this is the same as `walk("Pepper")`.' },
        { title: 'The callback runs', text: 'walk prints *Pepper goes for a walk*.' }
      ]
    },
    {
      type: 'timeline',
      caption: 'setTimeout books a callback for later. The program does not wait.',
      events: [
        { label: '0 ms', text: '`console.log("Shelter opens")` runs.' },
        { label: '0 ms', text: '`setTimeout` books the callback for 2000 ms from now, then returns straight away.' },
        { label: '0 ms', text: '`console.log("Visitors arrive")` runs. No waiting!' },
        { label: '2000 ms', text: 'Time is up: the callback runs and prints *Adoption papers are ready!*' }
      ]
    }
  ],
  syntax: {
    code: `function doTask(callback) {
  callback();                  // call the function you were given
}

doTask(myFunction);            // pass a named function: NO brackets
doTask(() => { /* ... */ });   // or pass an anonymous arrow function

setTimeout(callback, 2000);    // run callback once, after 2000 ms (2 seconds)`,
    notes: [
      'Pass a function by its name **without** brackets. Brackets would run it straight away.',
      'Inside the receiving function, the callback is just a parameter. Add brackets to run it: `callback()` or `callback(value)`.',
      'An anonymous arrow function can be written right inside the call.',
      '`setTimeout` times are in **milliseconds**: 1000 ms = 1 second. The code after it does not wait.'
    ]
  },
  example: {
    title: 'A day at the pet shelter',
    code: `function feed(pet) {
  console.log(\`\${pet} munches some food\`);
}

function walk(pet) {
  console.log(\`\${pet} goes for a walk\`);
}

function careFor(pet, task) {
  console.log(\`Caring for \${pet}...\`);
  task(pet);
}

careFor("Biscuit", feed);
careFor("Pepper", walk);
careFor("Luna", (pet) => console.log(\`\${pet} gets a brush\`));

const pets = ["Biscuit", "Pepper", "Luna"];
pets.forEach(feed);

console.log("Shelter opens");
setTimeout(() => {
  console.log("Adoption papers are ready!");
}, 2000);
console.log("Visitors arrive");`,
    output: `Caring for Biscuit...
Biscuit munches some food
Caring for Pepper...
Pepper goes for a walk
Caring for Luna...
Luna gets a brush
Biscuit munches some food
Pepper munches some food
Luna munches some food
Shelter opens
Visitors arrive
Adoption papers are ready!`
  },
  lineByLine: [
    { code: 'function careFor(pet, task) {', explain: '`careFor` has two parameters. The first will hold a pet\'s name. The second, `task`, will hold a **function**.' },
    { code: 'task(pet);', explain: 'Run whatever function was passed in, giving it the pet\'s name. `careFor` does not know or care which job it is. The callback decides that.' },
    { code: 'careFor("Biscuit", feed);', explain: 'Pass the feed function itself (no brackets!). Inside careFor, `task` is feed, so `task(pet)` means `feed("Biscuit")`.' },
    { code: 'careFor("Luna", (pet) => console.log(\`\${pet} gets a brush\`));', explain: 'This time the callback is an **anonymous arrow function**, created right inside the call. It has no name because it is only needed once.' },
    { code: 'pets.forEach(feed);', explain: '`forEach` is a higher-order function. It calls `feed` once for each pet, passing the pet in: `feed("Biscuit")`, `feed("Pepper")`, `feed("Luna")`.' },
    { code: 'setTimeout(() => {', explain: 'Book this arrow function to run after 2000 ms (2 seconds). `setTimeout` returns straight away. It does NOT pause the program.' },
    { code: 'console.log("Visitors arrive");', explain: 'This runs immediately, before the timer is up. That is why *Visitors arrive* prints before *Adoption papers are ready!*, even though it is written after the `setTimeout`.' }
  ],
  mistakes: [
    {
      title: 'Adding brackets when passing a callback',
      wrong: `function feed(pet) {
  console.log(\`\${pet} munches some food\`);
}
function careFor(pet, task) {
  task(pet);
}
careFor("Biscuit", feed());`,
      right: `function feed(pet) {
  console.log(\`\${pet} munches some food\`);
}
function careFor(pet, task) {
  task(pet);
}
careFor("Biscuit", feed);`,
      why: 'With brackets, `feed()` runs **immediately**, with no pet, so it prints *undefined munches some food*. Its result, `undefined`, is what gets passed to careFor. Then `task(pet)` tries to call undefined and crashes with *TypeError: task is not a function*. Pass the function itself: `feed`.'
    },
    {
      title: 'Running the function instead of giving it to setTimeout',
      wrong: `function ring() {
  console.log("Dinner time!");
}
setTimeout(ring(), 3000);`,
      right: `function ring() {
  console.log("Dinner time!");
}
setTimeout(ring, 3000);`,
      why: '`ring()` runs straight away, so *Dinner time!* prints at once with no wait, and `setTimeout` is handed `undefined` instead of a function. Without the brackets, the function itself is handed over and runs after 3 seconds.'
    },
    {
      title: 'Expecting setTimeout to pause the program',
      wrong: `console.log("Kennel door opens");
setTimeout(() => console.log("Dog walks in"), 1000);
console.log("Dog is inside!");`,
      right: `console.log("Kennel door opens");
setTimeout(() => {
  console.log("Dog walks in");
  console.log("Dog is inside!");
}, 1000);`,
      why: '`setTimeout` does not stop the program. In the wrong version, *Dog is inside!* prints straight away, a whole second before the dog walks in! Anything that must happen **after** the wait has to go **inside** the callback.'
    },
    {
      title: 'Forgetting to call the callback',
      wrong: `function careFor(pet, task) {
  console.log(\`Caring for \${pet}...\`);
  task;
}`,
      right: `function careFor(pet, task) {
  console.log(\`Caring for \${pet}...\`);
  task(pet);
}`,
      why: 'Writing just `task` mentions the function but never runs it, so the job silently never happens and there is no error message. A callback needs brackets (and usually an argument) to actually run.'
    }
  ],
  teacher: {
    overview: 'The big idea: **functions are values**. Once a function can be passed around like a number, you can hand it to another function and let that function "call it back" when ready. The most important practical skill is the bracket rule: `feed` hands the function over, while `feed()` runs it right now. `setTimeout` is a gentle first look at asynchronous code, where the program does not wait.',
    script: [
      'Before the screen: write three "job cards", FEED, WALK and BRUSH, each with a one-line instruction such as "Say: <pet> munches some food". Have a soft toy or picture for each pet.',
      'Play "shelter manager". You are the careFor function. Each student hands you a pet AND a job card. You say "Caring for Biscuit..." and then read the card aloud. Say: "I did not decide the job, the card did. The card is the callback."',
      'Ask: "What is the difference between handing me the WALK card and doing the walk yourself right now?" Link this to `walk` versus `walk()`.',
      'Show the first part of the example and run it. Point at `task(pet)` and say: "This is the moment I read the card out loud."',
      'Show the anonymous arrow function line. Say: "Sometimes you write a card on the spot instead of taking one from the pile."',
      'Show `pets.forEach(feed)` and ask: "You have used forEach before. What was the thing in its brackets?" (A callback!)',
      'For setTimeout, ask a student to set a phone timer for 5 seconds and keep chatting. When it rings, they shout "Adoption papers are ready!" Then ask them to predict the order of the last three lines of the example BEFORE pressing Run.',
      'Show the bracket mistake and read the TypeError together. Then give 15 minutes of practice and finish with the quiz.'
    ],
    questionsToAsk: [
      'What is a callback? (A function you pass into another function, so that function can run it later.)',
      'What is the difference between `feed` and `feed()`? (feed is the function itself; feed() runs it now and gives back its result.)',
      'In `pets.forEach(feed)`, how many times does feed run if there are 3 pets? (3 times, once for each pet.)',
      'If a program logs A, then sets a 1-second timeout to log B, then logs C, what order are they printed in? (A, C, B.)',
      'When would you choose a named callback instead of an anonymous arrow function? (When you reuse it or it is long. Anonymous is fine for short, one-off jobs.)'
    ],
    watchFor: [
      'Adding brackets when passing a callback, as in `careFor("Biscuit", feed())`.',
      'Believing `setTimeout` pauses everything, and writing "after" code below it instead of inside the callback.',
      'Losing track of which function calls which. Draw arrows to show that careFor calls `task`, and `task` IS feed.',
      'Thinking a 0 ms timeout runs immediately. It still waits until the current code has finished.'
    ],
    explorerTips: 'Act out the job cards for several rounds before touching code. Use named callbacks (feed, walk) first, and only introduce anonymous arrow functions once passing a named function feels easy. For setTimeout, stick to one timer and use a real kitchen or phone timer so the waiting is visible.',
    challengerTips: 'Show callbacks that return values (`applyTwice`) and several timers racing each other (see the challenger section). Ask why a 0 ms timer still runs after the next `console.log`. Set the "shelter notifications" challenge and ask them to write down the output order before running it.'
  },
  explorer: {
    analogy: 'Imagine giving a dog walker a **sealed instruction card** that says "When you reach the park, throw the ball." The walker carries the card around. Nothing happens until they reach the park. Then they open the card and do what it says.\n\n- The **card** is the callback function.\n- **Handing it over** is passing it without brackets: `walkDog(throwBall)`.\n- **Opening it at the park** is the other function calling it: `callback()`.\n\nIf you shout "throw the ball!" before they even leave the house (`throwBall()`), the ball gets thrown in the hallway. Far too early!'
  },
  challenger: {
    deeper: 'A callback can **return a value** to the function that called it, so higher-order functions can use callbacks to change data or make decisions. `applyTwice(5, addTreat)` runs the callback on 5, then runs it again on the result.\n\nWith timers, JavaScript keeps a list of booked callbacks. None of them can run until all the normal code has finished, **not even a 0 ms timer**. After that, they run in order of their times. This pattern of finishing the current code first and then handling the waiting callbacks is how JavaScript does asynchronous work. It is the foundation for Promises and `async`/`await` later in this level.',
    code: `function applyTwice(value, fn) {
  return fn(fn(value));
}
const addTreat = (n) => n + 2;
console.log(applyTwice(5, addTreat));

setTimeout(() => console.log("C: after 1 second"), 1000);
setTimeout(() => console.log("B: after 0 seconds"), 0);
console.log("A: right now");`,
    output: `9
A: right now
B: after 0 seconds
C: after 1 second`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'What is a callback?',
      options: [
        'A function passed into another function, so that function can run it when it is ready',
        'A phone number stored in a variable',
        'A function that can only ever run once',
        'An error message shown in the console'
      ],
      answer: 0,
      hints: ['Think of the pet shelter: you hand something over and it is used later.'],
      solution: 'A callback is a **function passed as an argument** to another function. The receiving function decides when to "call it back", for example once per item (`forEach`) or after a delay (`setTimeout`).'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What will this code print?',
      code: `function greetPet(pet, callback) {
  console.log(\`Hello \${pet}!\`);
  callback();
}
greetPet("Mochi", () => console.log("Tail wags"));`,
      answer: 'Hello Mochi!\nTail wags',
      hints: ['Follow `greetPet` line by line. What does it do first?', 'The arrow function is the callback. When does it run?'],
      solution: 'It prints **Hello Mochi!** and then **Tail wags**. `greetPet` prints its greeting first, then calls the callback it was given, which is the arrow function that prints *Tail wags*.'
    },
    {
      id: 'p3', type: 'predict',
      q: 'In what order are these lines printed?',
      code: `console.log("1: Open the gate");
setTimeout(() => console.log("2: Dog runs in"), 1000);
console.log("3: Close the gate");`,
      options: [
        '1: Open the gate\n2: Dog runs in\n3: Close the gate',
        '1: Open the gate\n3: Close the gate\n2: Dog runs in',
        '2: Dog runs in\n1: Open the gate\n3: Close the gate',
        '1: Open the gate\n3: Close the gate'
      ],
      answer: 1,
      hints: ['Does `setTimeout` make the program wait on that line?', 'The callback is only booked. It runs after 1 second, once the other lines are done.'],
      solution: 'Lines 1 and 3 run straight away. The `setTimeout` callback is booked for 1 second later, so *2: Dog runs in* is printed **last**. (Oops, the gate was closed before the dog got in!)'
    },
    {
      id: 'p4', type: 'error',
      q: 'This prints *undefined is getting a bath* and then crashes with *TypeError: job is not a function*. Why?',
      code: `function bathTime(pet) {
  console.log(\`\${pet} is getting a bath\`);
}
function schedule(pet, job) {
  job(pet);
}
schedule("Rocky", bathTime());`,
      options: [
        '`job` is not allowed as a parameter name.',
        '`bathTime` must be written as an arrow function.',
        '`bathTime()` runs straight away with no pet, and its result (undefined) is passed instead of the function. Pass `bathTime` without brackets.',
        '`schedule` must return a value.'
      ],
      answer: 2,
      solutionCode: `function bathTime(pet) {
  console.log(\`\${pet} is getting a bath\`);
}
function schedule(pet, job) {
  job(pet);
}
schedule("Rocky", bathTime);`,
      output: 'Rocky is getting a bath',
      hints: ['Look at the last line. What do the brackets after `bathTime` do?', 'Where does the word *undefined* in the output come from?'],
      solution: 'The brackets make `bathTime` run immediately, with no pet, printing *undefined is getting a bath*. It returns `undefined`, so `job` is undefined and `job(pet)` crashes. Passing `bathTime` without brackets hands over the function, and `schedule` calls it with "Rocky".'
    },
    {
      id: 'p5', type: 'fill',
      q: 'Fill in the blanks so the code strokes every cat, using the named function `stroke` as the callback.',
      code: `const cats = ["Tiger", "Smudge"];
function stroke(cat) {
  console.log(\`Stroking \${cat}\`);
}
cats.___(___);`,
      blanks: [['forEach'], ['stroke']],
      output: 'Stroking Tiger\nStroking Smudge',
      hints: ['Which array method calls a function once for every item?', 'Pass the function by its name. Should it have brackets?'],
      solution: '`cats.forEach(stroke);` calls `stroke` once for each cat: `stroke("Tiger")`, then `stroke("Smudge")`. There are no brackets after `stroke` because we are handing the function over, not running it.'
    },
    {
      id: 'p6', type: 'code',
      q: 'Write a function `twice(task)` that calls the callback `task` two times.',
      starter: 'function twice(task) {\n  // call task two times\n}\n',
      solutionCode: `function twice(task) {
  task();
  task();
}`,
      check: {
        tests: 'twice(() => console.log("Woof!"));\ntwice(() => console.log("Meow!"));',
        output: 'Woof!\nWoof!\nMeow!\nMeow!'
      },
      hints: ['`task` holds a function. How do you make a function run?', 'Write `task();` twice.'],
      solution: 'Inside `twice`, the parameter `task` holds whatever function was passed in. Writing `task();` twice runs it twice. The same `twice` function works for any callback.'
    },
    {
      id: 'p7', type: 'tf',
      q: 'True or false: `setTimeout` pauses the whole program until the time is up.',
      answer: false,
      hints: ['Think about the order of the lines in the example: "Visitors arrive" came before the adoption papers.'],
      solution: '**False.** `setTimeout` only **books** the callback for later and returns straight away. The rest of the program carries on immediately. That is what asynchronous means.'
    },
    {
      id: 'p8', type: 'predict', track: 'explorer',
      q: 'What does this print?',
      code: `const dogs = ["Rex", "Bella"];
dogs.forEach((dog) => console.log(\`\${dog} sits\`));`,
      answer: 'Rex sits\nBella sits',
      hints: ['`forEach` runs the arrow function once for each dog.'],
      solution: 'It prints **Rex sits** and then **Bella sits**. The anonymous arrow function is the callback, and `forEach` calls it once for each item in the array.'
    },
    {
      id: 'p9', type: 'mcq', track: 'explorer',
      q: 'Which line passes the function `feed` as a callback correctly?',
      options: [
        'careFor("Ollie", feed());',
        'careFor("Ollie", "feed");',
        'careFor(feed("Ollie"));',
        'careFor("Ollie", feed);'
      ],
      answer: 3,
      hints: ['Remember the bracket rule: no brackets means "here is the function".', 'Quotes would turn it into a word, not a function.'],
      solution: '`careFor("Ollie", feed);` hands over the function itself. With brackets it would run too early, and with quotes it would just be the text "feed".'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger',
      q: 'Three timers and one normal line. What is printed?',
      code: `setTimeout(() => console.log("vet"), 300);
setTimeout(() => console.log("lunch"), 100);
console.log("check-in");
setTimeout(() => console.log("play"), 0);`,
      answer: 'check-in\nplay\nlunch\nvet',
      hints: ['First, all the normal code runs. Which line is not inside a timer?', 'Then the timers run in order of their delay, shortest first.'],
      solution: 'It prints **check-in**, **play**, **lunch**, **vet**. The normal `console.log` runs first, even though it is the third line. Then the timers fire in order of their times: 0 ms, 100 ms, 300 ms. A 0 ms timer still has to wait for the normal code to finish.'
    },
    {
      id: 'p11', type: 'code', track: 'challenger',
      q: 'Write a function `repeatTask(times, task)` that calls `task` the given number of times, passing in the round number (1, 2, 3…) each time.',
      starter: 'function repeatTask(times, task) {\n  // call task(1), task(2), ... up to task(times)\n}\n',
      solutionCode: `function repeatTask(times, task) {
  for (let round = 1; round <= times; round++) {
    task(round);
  }
}`,
      check: {
        tests: 'repeatTask(3, (round) => console.log(\`Round \${round}: fetch the ball\`));\nrepeatTask(0, (round) => console.log("This never prints"));',
        output: 'Round 1: fetch the ball\nRound 2: fetch the ball\nRound 3: fetch the ball'
      },
      hints: ['Use a `for` loop that counts from 1 up to `times`.', 'Inside the loop, call the callback and pass it the current round: `task(round)`.'],
      solution: 'A `for` loop counts from 1 to `times`, and each turn calls `task(round)`. The callback decides what to do with the number. With `times` set to 0 the loop never runs, so the callback is never called.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Shelter notifications.** Write a function `whenReady(pet, seconds, onReady)` that uses `setTimeout` to call the callback `onReady` with the pet\'s name after the given number of **seconds**. Before running the starter code, write down the order you expect the messages to appear in!',
    starter: `function whenReady(pet, seconds, onReady) {
  // After the given number of seconds, call onReady with the pet's name
}

const notify = (pet) => console.log(\`\${pet} is ready to go home!\`);
whenReady("Biscuit", 3, notify);
whenReady("Pepper", 1, notify);
whenReady("Luna", 2, (pet) => console.log(\`Say goodbye to \${pet}\`));
console.log("All requests sent");
`,
    solutionCode: `function whenReady(pet, seconds, onReady) {
  setTimeout(() => onReady(pet), seconds * 1000);
}

const notify = (pet) => console.log(\`\${pet} is ready to go home!\`);
whenReady("Biscuit", 3, notify);
whenReady("Pepper", 1, notify);
whenReady("Luna", 2, (pet) => console.log(\`Say goodbye to \${pet}\`));
console.log("All requests sent");`,
    check: {
      tests: 'whenReady("Mochi", 0, notify);',
      output: 'All requests sent\nMochi is ready to go home!\nPepper is ready to go home!\nSay goodbye to Luna\nBiscuit is ready to go home!'
    },
    hints: [
      '`setTimeout` needs a function and a time in **milliseconds**. How many milliseconds are in `seconds` seconds?',
      'You cannot write `setTimeout(onReady(pet), …)`, because that would run it straight away. Wrap it in a small arrow function instead: `() => onReady(pet)`.',
      'Remember: no timer runs until all the normal code has finished.'
    ],
    solution: 'Inside `whenReady`, `setTimeout(() => onReady(pet), seconds * 1000);` books a small arrow function that will call the callback with the pet\'s name. We need the wrapper because `onReady` must be called WITH an argument, but not until later. *All requests sent* prints first because it is normal code. Then the timers fire shortest first: Mochi (0 s), Pepper (1 s), Luna (2 s), Biscuit (3 s).'
  },
  quiz: [
    {
      q: 'Which of these can be passed into a function as an argument?',
      options: [
        'Only numbers and strings',
        'Numbers, strings, arrays, objects, and even other functions',
        'Only arrays',
        'Anything except functions'
      ],
      answer: 1,
      hint: 'In JavaScript, functions are values too.',
      explain: 'Functions are values, so they can be passed into other functions just like numbers or arrays. A function passed in like this is called a callback.'
    },
    {
      q: 'How many times is *Hop* printed?',
      code: 'function run(fn) {\n  fn();\n  fn();\n}\nrun(() => console.log("Hop"));',
      options: ['0', '1', '3', '2'],
      answer: 3,
      hint: 'Count how many times the callback is called inside `run`.',
      explain: '`run` calls its callback twice, so *Hop* is printed 2 times.'
    },
    {
      q: 'In what order are the letters printed?',
      code: 'console.log("A");\nsetTimeout(() => console.log("B"), 500);\nconsole.log("C");',
      options: ['A B C', 'B A C', 'A C B', 'C A B'],
      answer: 2,
      hint: 'Does the program wait at the setTimeout line?',
      explain: 'A and C run straight away. B is booked for 500 ms later, so it comes last: A, C, B.'
    },
    {
      q: 'Which line hands the function `bark` to setTimeout without running it first?',
      options: ['setTimeout(bark, 1000);', 'setTimeout(bark(), 1000);', 'setTimeout("bark", 1000);', 'setTimeout(bark(1000));'],
      answer: 0,
      hint: 'Brackets mean "run it now".',
      explain: 'Without brackets, `bark` is the function itself, and setTimeout will run it after 1000 ms. With brackets it would run immediately.'
    },
    {
      q: 'How long is 2500 milliseconds?',
      options: ['25 seconds', '2.5 seconds', '250 seconds', '0.25 seconds'],
      answer: 1,
      hint: '1000 milliseconds is 1 second.',
      explain: '2500 ÷ 1000 = 2.5, so 2500 ms is two and a half seconds.'
    }
  ],
  flashcards: [
    { front: 'What is a callback?', back: 'A function passed into another function, which runs it when it is ready.' },
    { front: '`feed` vs `feed()`?', back: '`feed` is the function itself (hand it over). `feed()` runs it right now.' },
    { front: 'What does `setTimeout(fn, 2000)` do?', back: 'Books `fn` to run once, after 2000 ms (2 seconds). The program carries on without waiting.' },
    { front: 'What is a higher-order function?', back: 'A function that takes another function as an argument, like `forEach` or `setTimeout`.' },
    { front: 'What does asynchronous mean?', back: 'Code that finishes later, while the rest of the program keeps going.' }
  ],
  summary: [
    'Functions are **values**: you can store them, pass them around and hand them to other functions.',
    'A **callback** is a function passed into another function, which calls it when it is ready.',
    'Pass a callback **without brackets** (`feed`). Brackets (`feed()`) would run it immediately.',
    '`forEach` and `setTimeout` both take callbacks. Use a named function or an anonymous arrow function.',
    '`setTimeout` runs its callback later and does **not** pause the program. This is **asynchronous** code.'
  ]
});
