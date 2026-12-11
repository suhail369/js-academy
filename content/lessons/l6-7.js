JSA.lesson({
  id: 'l6-7',
  title: 'shift() and unshift()',
  objectives: [
    'Remove the first item of an array with `shift()` and keep it.',
    'Add one or more items to the start of an array with `unshift()`.',
    'Explain that every other item\'s index changes when you add or remove at the start.',
    'Compare `push`, `pop`, `shift` and `unshift`, and use `push` + `shift` to make a queue.'
  ],
  explanation: [
    'Last lesson, `push` and `pop` worked at the **end** of an array. Their partners, `shift` and `unshift`, work at the **start**.',
    '**`shift()`** removes the **first** item (index 0) and returns it, just like `pop` returns the item it removes. Nothing goes in its brackets. Then every other item **shuffles down** one place: the item that was at index 1 is now at index 0, and so on. If the array is empty, `shift()` returns `undefined`.',
    '**`unshift(item)`** adds an item to the **front** of the array. Every existing item **shuffles up** one place to make room. Like `push`, it returns the **new length**, and it can add several items at once: `queue.unshift("Mei", "Sam")` puts Mei first and Sam second — they keep the order you wrote them.',
    'A memory trick: `pop` and `shift` both **remove** an item and hand it back. `push` and `unshift` both **add** and hand back the new length. `push`/`pop` work at the **end**; `shift`/`unshift` work at the **start**.',
    'Because shift and unshift move everything along, **every index changes**. If Noah was at index 1 and someone is shifted off the front, Noah is now at index 0. Be careful if you saved an index in a variable before shifting!',
    'Now for a really useful pattern. When you `push` people onto the back and `shift` them off the front, the array behaves like a **queue**: the first person to join is the first person served. Programmers call this **FIFO** — *First In, First Out*. Compare this with last lesson\'s stack (LIFO). Queues are everywhere: printers printing documents in order, messages arriving in a chat, players waiting for a game.'
  ],
  keyTerms: [
    { term: 'shift()', meaning: 'An array method that removes the **first** item and returns it. Every other item moves down one index.' },
    { term: 'unshift()', meaning: 'An array method that adds one or more items to the **start** and returns the new length. Every other item moves up one index.' },
    { term: 'queue (FIFO)', meaning: 'A list where items join at the back and leave from the front: First In, First Out — like a lunch queue.' },
    { term: 're-index', meaning: 'When items move to new index numbers because something was added or removed in front of them.' }
  ],
  realLife: {
    emoji: '🍕',
    title: 'The school lunch queue',
    text: 'At lunchtime, pupils join the queue at the **back** (`push`). The dinner staff serve the person at the **front** (`shift`), and everyone else shuffles forward one step. Whoever arrived first gets served first — that is fair, and it is **First In, First Out**. Once in a while, a teacher on duty is allowed to go straight to the **front** of the queue (`unshift`), and everyone shuffles back one step to make space.'
  },
  visual: [
    {
      type: 'steps',
      caption: 'The bouncy castle queue at Mei\'s birthday party',
      items: [
        { title: 'const queue = ["Ella", "Noah", "Lina"];', text: 'Ella is at the front (index 0).' },
        { title: 'queue.push("Tariq");', text: 'Tariq joins the back → `["Ella", "Noah", "Lina", "Tariq"]`.' },
        { title: 'const turn = queue.shift();', text: 'Ella leaves the front for her turn. Everyone shuffles down: Noah is now index 0 → `["Noah", "Lina", "Tariq"]`.' },
        { title: 'queue.unshift("Mei");', text: 'The birthday girl goes to the front. Everyone shuffles up → `["Mei", "Noah", "Lina", "Tariq"]`.' }
      ]
    },
    {
      type: 'table',
      caption: 'The four add/remove methods side by side',
      headers: ['Method', 'Where?', 'Adds or removes?', 'Returns'],
      rows: [
        ['push(item)', 'End', 'Adds', 'New length'],
        ['pop()', 'End', 'Removes', 'The removed item'],
        ['unshift(item)', 'Start', 'Adds', 'New length'],
        ['shift()', 'Start', 'Removes', 'The removed item']
      ]
    }
  ],
  syntax: {
    code: 'const first = array.shift();    // remove the first item and keep it\narray.unshift(item);            // add to the start\narray.unshift(item1, item2);    // add several to the start (order kept)\n\n// A queue: join at the back, leave from the front\nqueue.push(person);\nconst next = queue.shift();',
    notes: [
      '`shift()` takes nothing in its brackets and returns the removed first item (or `undefined` if empty).',
      '`unshift()` returns the new length, just like `push()`.',
      'After either method, **all the other items have new indexes**.',
      '`push` + `shift` = a queue (First In, First Out).'
    ]
  },
  example: {
    title: 'The bouncy castle queue',
    code: `const queue = ["Ella", "Noah", "Lina"];
console.log("Queue:", queue);

queue.push("Tariq");
console.log("Tariq joins the back:", queue);

const turn = queue.shift();
console.log(turn + " bounces on the castle!");
console.log("Queue:", queue);
console.log("Now at the front:", queue[0]);

const size = queue.unshift("Mei");
console.log("Birthday girl Mei goes first. Queue size:", size);
console.log("Queue:", queue);`,
    output: `Queue: ["Ella", "Noah", "Lina"]
Tariq joins the back: ["Ella", "Noah", "Lina", "Tariq"]
Ella bounces on the castle!
Queue: ["Noah", "Lina", "Tariq"]
Now at the front: Noah
Birthday girl Mei goes first. Queue size: 4
Queue: ["Mei", "Noah", "Lina", "Tariq"]`
  },
  lineByLine: [
    { code: 'queue.push("Tariq");', explain: 'Joining a queue means going to the **back**, so we use `push` from last lesson.' },
    { code: 'const turn = queue.shift();', explain: '`shift` removes the **first** item, "Ella", and returns it, so `turn` holds "Ella".' },
    { code: 'console.log("Queue:", queue);', explain: 'Ella has gone and everyone moved forward: Noah went from index 1 to index 0, Lina from 2 to 1, Tariq from 3 to 2.' },
    { code: 'console.log("Now at the front:", queue[0]);', explain: 'Index 0 is always the front of the queue — and now it is Noah.' },
    { code: 'const size = queue.unshift("Mei");', explain: '`unshift` adds Mei at index 0 and everyone moves back one place. Like `push`, it returns the new length: 4.' },
    { code: 'console.log("Queue:", queue);', explain: 'Mei is first, and the others are still in the same order behind her.' }
  ],
  mistakes: [
    {
      title: 'Using pop() to serve the front of a queue',
      wrong: `const queue = ["Mei", "Tariq", "Noah"];
const next = queue.pop();   // Noah!`,
      right: `const queue = ["Mei", "Tariq", "Noah"];
const next = queue.shift(); // Mei`,
      why: '`pop` takes from the **end** of the array — the person who joined **last**. That is not fair in a queue! `shift` takes from the **start**, the person who has waited longest.'
    },
    {
      title: 'Mixing up shift and unshift',
      wrong: `const queue = ["Leo", "Zara"];
queue.shift("Mei");   // removes Leo, ignores Mei!`,
      right: `const queue = ["Leo", "Zara"];
queue.unshift("Mei"); // ["Mei", "Leo", "Zara"]`,
      why: '`shift` **removes** the first item and ignores anything in its brackets. To **add** to the front you need `unshift`. Think: "*un*-shift undoes a shift by putting someone back at the front."'
    },
    {
      title: 'Using an old index after shifting',
      wrong: `const queue = ["Ella", "Noah", "Lina"];
const noahSpot = 1;
queue.shift();
console.log(queue[noahSpot]);   // Lina!`,
      right: `const queue = ["Ella", "Noah", "Lina"];
queue.shift();
console.log(queue[0]);          // Noah`,
      why: 'After a `shift`, every item moves down one index. Noah **was** at index 1, but now he is at index 0. Indexes saved before a shift or unshift may point to the wrong item afterwards.'
    }
  ],
  teacher: {
    overview: 'The aha: `shift`/`unshift` are the "front-door" versions of `pop`/`push`, and they make every other item **move**. The queue (FIFO) vs stack (LIFO) contrast is the big conceptual payoff — act both out physically.',
    script: [
      'Before the screen: line up 3–4 soft toys or chairs in a row to be a queue. Label the front spot "index 0".',
      'Say: "Someone joins the queue — where do they go?" (The back.) Add a toy: "That is `push`."',
      'Say: "The front person gets served." Remove the front toy and slide the others forward. Ask: "Who is at index 0 now?" Say: "That is `shift` — and notice everyone moved."',
      'Say: "The birthday girl goes straight to the front." Slide everyone back and add a toy at the front: "That is `unshift`."',
      'Draw the four-method table on paper together: where it works (start/end), adds or removes, what it returns.',
      'Run the example and compare it with the toys. Point out `queue[0]` changing.',
      'Compare stack vs queue: push three toys, then serve them once with `pop` (last first) and once with `shift` (first first). Ask which one is fair for a lunch queue.',
      'Practice questions and quiz. Finish by asking them to name one real queue and one real stack.'
    ],
    questionsToAsk: [
      'What does `shift()` do, and what does it return? (Removes the first item and returns it.)',
      'What does `unshift("Mei")` do? (Adds Mei to the start; returns the new length.)',
      'After a shift, what happens to the item that was at index 1? (It moves to index 0.)',
      'Which two methods make a fair queue? (`push` to join at the back, `shift` to serve the front.)',
      'What is the difference between FIFO and LIFO? (Queue: first in, first out. Stack: last in, first out.)'
    ],
    watchFor: [
      'Mixing up `shift` (removes) and `unshift` (adds).',
      'Using `pop` when they mean "serve the front".',
      'Forgetting that indexes change after adding or removing at the front.',
      'Expecting `unshift("A", "B")` to put B first (it keeps the order: A, B).'
    ],
    explorerTips: 'Keep the toy queue on the table and act out every line. Introduce `shift` first (it is like `pop` at the other end), then `unshift`. Use the sentence "push and unshift ADD; pop and shift TAKE". Keep queues to 3 people.',
    challengerTips: 'Explore rotating a list with `list.push(list.shift())` (pass the parcel!) and processing a whole queue with a `while` loop. Discuss why shift/unshift are slower than push/pop on huge arrays (see deeper). The challenge builds a full queue manager with three functions.'
  },
  explorer: {
    analogy: 'Imagine a **slide at the playground** with a ladder. Children wait in a line at the bottom of the ladder.\n\n- A new child arrives → they stand at the **back** of the line: `push`.\n- The child at the **front** climbs up and goes down the slide: `shift`. Everyone steps forward one place.\n- The birthday child is allowed to jump in at the **front**: `unshift`. Everyone steps back one place.\n\nThe first child who lined up is the first one down the slide. First in, first out!'
  },
  challenger: {
    deeper: 'Why do the indexes change? An array always keeps its items packed together from index 0 upwards. Remove the front item and every other item must be **renumbered** to close the gap. That is why `shift` and `unshift` are slower than `push` and `pop` for huge arrays: with a million items, a million items have to move. For the small lists in this course you will never notice — but it is a good example of how the choice of method affects speed.\n\nA `while` loop that checks the length is a tidy way to serve a whole queue, and `list.push(list.shift())` moves the front item to the back — handy for taking turns in a game.',
    code: `const queue = ["Kofi", "Zara", "Sam"];
let round = 1;
while (queue.length > 0) {
  console.log("Turn " + round + ": " + queue.shift());
  round++;
}
console.log(queue.shift());

const turns = ["Priya", "Leo", "Amir"];
turns.push(turns.shift());
console.log(turns);`,
    output: `Turn 1: Kofi
Turn 2: Zara
Turn 3: Sam
undefined
["Leo", "Amir", "Priya"]`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'Which method removes the **first** item of an array?',
      options: ['pop()', 'push()', 'unshift()', 'shift()'],
      answer: 3,
      hints: ['`pop` works at the end. Which method is its partner at the start?'],
      solution: '`shift()` removes the first item (index 0) and returns it. `pop()` removes the last item, and `push`/`unshift` add items.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What will this print? Type the exact output.',
      code: `const guests = ["Leo", "Maya"];
guests.unshift("Kofi");
console.log(guests);`,
      answer: '["Kofi", "Leo", "Maya"]',
      hints: ['`unshift` adds to the start.'],
      solution: '`unshift` puts "Kofi" at index 0 and moves the others up: `["Kofi", "Leo", "Maya"]`.'
    },
    {
      id: 'p3', type: 'predict',
      q: 'What will this print?',
      code: `const line = ["Priya", "Sam", "Lina"];
const first = line.shift();
console.log(first);
console.log(line[0]);
console.log(line.length);`,
      answer: 'Priya\nSam\n2',
      hints: ['`shift` returns the item it removed.', 'After the shift, who is at index 0? How many are left?'],
      solution: '`shift` removes and returns **Priya**. Everyone moves down, so `line[0]` is now **Sam**, and the length is **2**.'
    },
    {
      id: 'p4', type: 'tf',
      q: 'True or false: after `shift()`, the item that was at index 1 is now at index 0.',
      answer: true,
      hints: ['What happens to everyone in a queue when the front person leaves?'],
      solution: '**True.** When the first item is removed, every other item moves down one index to fill the gap.'
    },
    {
      id: 'p5', type: 'fill',
      q: 'Fill in the methods: Zara pushes in at the **front**, then the front person is **served**.',
      code: `const queue = ["Noah", "Ella"];
queue.___("Zara");
const served = queue.___();
console.log(served, queue);`,
      blanks: [['unshift'], ['shift']],
      output: 'Zara ["Noah", "Ella"]',
      hints: ['One method adds to the start, the other removes from the start.'],
      solution: '`unshift("Zara")` makes the queue `["Zara", "Noah", "Ella"]`. Then `shift()` removes and returns the front person — Zara — leaving `["Noah", "Ella"]`.'
    },
    {
      id: 'p6', type: 'code',
      q: '**Lunch queue.** Priya joins the **back** of `lunchQueue`. Then the person at the **front** is served — store them in a variable called `served`. Print `"Served:"` with the served person, then print the queue.',
      starter: 'const lunchQueue = ["Amir", "Lina", "Sam"];\n\n// Priya joins the back\n\n// Serve the front person\n\n// Print the results\n',
      solutionCode: `const lunchQueue = ["Amir", "Lina", "Sam"];
lunchQueue.push("Priya");
const served = lunchQueue.shift();
console.log("Served:", served);
console.log(lunchQueue);`,
      check: { output: 'Served: Amir\n["Lina", "Sam", "Priya"]' },
      hints: ['Joining the back uses `push`.', 'Serving the front uses `shift`, which returns the person.'],
      solution: '`push("Priya")` adds her to the back. `shift()` removes and returns Amir. Output: `Served: Amir` then `["Lina", "Sam", "Priya"]`. That is a queue in action: first in, first out.'
    },
    {
      id: 'p7', type: 'error',
      q: 'The party host wants to let the **first** child in the queue have a turn, but the program says `Next to bounce: Noah`. What is wrong?',
      code: `const queue = ["Mei", "Tariq", "Noah"];
const next = queue.pop();
console.log("Next to bounce:", next);`,
      options: [
        '`pop()` takes from the end. To take from the front, use `shift()`.',
        'The queue should be made with `let`.',
        '`pop()` needs the name in its brackets: `queue.pop("Mei")`.',
        'You cannot store the result of `pop()` in a variable.'
      ],
      answer: 0,
      solutionCode: `const queue = ["Mei", "Tariq", "Noah"];
const next = queue.shift();
console.log("Next to bounce:", next);`,
      output: 'Next to bounce: Mei',
      hints: ['Which end does `pop` work on?', 'Which method removes from the start?'],
      solution: '`pop` removes the **last** child, Noah, who arrived most recently. For a fair queue use `shift`, which removes the **first** child, Mei.'
    },
    {
      id: 'p8', type: 'mcq', track: 'explorer',
      q: 'Which method adds someone to the **front** of a queue?',
      options: ['push()', 'unshift()', 'shift()', 'pop()'],
      answer: 1,
      hints: ['It is the method with the longest name.'],
      solution: '`unshift()` adds to the front. `push()` adds to the back, and `shift()` and `pop()` remove.'
    },
    {
      id: 'p9', type: 'code', track: 'explorer',
      q: 'Add `"Mei"` to the **front** of the `queue` array, then print it.',
      starter: 'const queue = ["Leo", "Zara"];\n\n// Add Mei to the front\n\n// Print the queue\n',
      solutionCode: `const queue = ["Leo", "Zara"];
queue.unshift("Mei");
console.log(queue);`,
      check: { output: '["Mei", "Leo", "Zara"]' },
      hints: ['Use `queue.unshift(...)` with Mei\'s name in the brackets.'],
      solution: '`queue.unshift("Mei");` puts Mei at index 0, so the queue prints as `["Mei", "Leo", "Zara"]`.'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger',
      q: '`list.push(list.shift())` is a "pass the parcel" move. What does this print?',
      code: `const players = ["Priya", "Leo", "Zara"];
players.push(players.shift());
players.push(players.shift());
console.log(players);`,
      answer: '["Zara", "Priya", "Leo"]',
      hints: ['`players.shift()` runs first and returns the front player — who is then pushed onto the back.', 'Write the array down after each line.'],
      solution: 'First line: Priya is shifted off and pushed on the back → `["Leo", "Zara", "Priya"]`. Second line: Leo is moved to the back → `["Zara", "Priya", "Leo"]`.'
    },
    {
      id: 'p11', type: 'predict', track: 'challenger',
      q: 'Careful with the order! What does this print?',
      code: `const q = ["Sam"];
console.log(q.unshift("Ella", "Kofi"));
console.log(q);`,
      options: ['3\n["Ella", "Kofi", "Sam"]', '3\n["Kofi", "Ella", "Sam"]', '["Ella", "Kofi", "Sam"]\n3', '2\n["Ella", "Kofi", "Sam"]'],
      answer: 0,
      hints: ['`unshift` returns the new length.', 'When you unshift several items at once, do they keep the order you wrote them in?'],
      solution: '`unshift` returns the new length, **3**. Several items added at once keep their written order, so Ella comes before Kofi: `["Ella", "Kofi", "Sam"]`.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Bouncy castle manager.** Using the empty `queue` array, write three arrow functions:\n\n- `joinQueue(child)` — push the child onto the back and print `"<child> joins the queue (position <n>)"`, using the value `push` returns.\n- `jumpToFront(child)` — unshift the child and print `"<child> jumps to the front!"`.\n- `nextTurn()` — if the queue is empty print `"The castle is free!"`, otherwise shift the front child and print `"<child>, your turn!"`.\n\nThen run: `joinQueue("Ella"); joinQueue("Noah"); jumpToFront("Mei"); nextTurn(); nextTurn(); joinQueue("Lina"); nextTurn(); nextTurn(); nextTurn();`',
    starter: 'const queue = [];\n\n// Write joinQueue, jumpToFront and nextTurn here\n\n\n// Run the sequence from the question\n',
    solutionCode: `const queue = [];

const joinQueue = (child) => {
  const position = queue.push(child);
  console.log(child + " joins the queue (position " + position + ")");
};

const jumpToFront = (child) => {
  queue.unshift(child);
  console.log(child + " jumps to the front!");
};

const nextTurn = () => {
  if (queue.length === 0) {
    console.log("The castle is free!");
  } else {
    const child = queue.shift();
    console.log(child + ", your turn!");
  }
};

joinQueue("Ella");
joinQueue("Noah");
jumpToFront("Mei");
nextTurn();
nextTurn();
joinQueue("Lina");
nextTurn();
nextTurn();
nextTurn();`,
    check: { output: 'Ella joins the queue (position 1)\nNoah joins the queue (position 2)\nMei jumps to the front!\nMei, your turn!\nElla, your turn!\nLina joins the queue (position 2)\nNoah, your turn!\nLina, your turn!\nThe castle is free!' },
    hints: [
      '`push` returns the new length — which is also the child\'s position in the queue.',
      'In `nextTurn`, check `queue.length === 0` **before** shifting.',
      'Trace it on paper: after `jumpToFront("Mei")` the queue is `["Mei", "Ella", "Noah"]`.'
    ],
    solution: 'Ella and Noah join (positions 1 and 2), then Mei jumps to the front: `["Mei", "Ella", "Noah"]`. Two turns shift Mei then Ella. Lina joins behind Noah (push returns 2). Two more turns shift Noah then Lina. The last call finds an empty queue and prints the "free" message instead of trying to shift.'
  },
  quiz: [
    {
      q: 'What does `shift()` do?',
      options: ['Adds an item to the end', 'Removes the first item and returns it', 'Removes the last item', 'Adds an item to the start'],
      answer: 1,
      hint: 'It is the front-of-the-array version of `pop()`.',
      explain: '`shift()` removes the item at index 0 and returns it. Everything else moves down one place.'
    },
    {
      q: 'What does this print?',
      code: 'const pets = ["cat", "dog"];\npets.unshift("fox");\nconsole.log(pets);',
      options: ['["cat", "dog", "fox"]', '["fox", "dog"]', '["fox", "cat", "dog"]', '["cat", "fox", "dog"]'],
      answer: 2,
      hint: '`unshift` adds without removing anything.',
      explain: '`unshift` adds "fox" to the start and moves the others up: `["fox", "cat", "dog"]`.'
    },
    {
      q: 'A queue is described as FIFO. What does that stand for?',
      options: ['Last In, First Out', 'First In, Last Out', 'Fast In, Fast Out', 'First In, First Out'],
      answer: 3,
      hint: 'Think of a fair lunch queue: who gets served first?',
      explain: 'First In, First Out — whoever joined first is served first.'
    },
    {
      q: 'Which two methods together make a fair queue?',
      options: ['push and shift', 'push and pop', 'unshift and shift', 'push and unshift'],
      answer: 0,
      hint: 'Join at the back, leave from the front.',
      explain: '`push` adds to the back and `shift` removes from the front, so the first to join is the first to leave.'
    },
    {
      q: 'What does this print?',
      code: 'const a = ["red", "blue", "green"];\na.shift();\nconsole.log(a[0]);',
      options: ['red', 'blue', 'green', 'undefined'],
      answer: 1,
      hint: 'After the first item is removed, who moves into index 0?',
      explain: '"red" is removed and everything moves down, so `a[0]` is now "blue".'
    }
  ],
  flashcards: [
    { front: 'What does `shift()` do and return?', back: 'Removes the first item; returns it (or `undefined` if empty).' },
    { front: 'What does `unshift(x)` do and return?', back: 'Adds x to the start; returns the new length.' },
    { front: 'What is a queue?', back: 'First In, First Out (FIFO): join with `push`, leave with `shift`.' },
    { front: 'What happens to indexes after `shift()` or `unshift()`?', back: 'Every other item moves to a new index (down one after shift, up one after unshift).' }
  ],
  summary: [
    '**`shift()`** removes the **first** item and returns it; **`unshift(item)`** adds to the **start** and returns the new length.',
    '`push`/`pop` work at the end; `shift`/`unshift` work at the start.',
    'Adding or removing at the start makes **every other item change index**.',
    '`push` + `shift` makes a **queue**: First In, First Out (FIFO).',
    '`push` + `pop` makes a **stack**: Last In, First Out (LIFO).'
  ]
});
