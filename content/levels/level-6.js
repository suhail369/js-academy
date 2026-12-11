JSA.levelGuide(6, {
  overview: 'Level 6 introduces **arrays**: one variable that holds a whole ordered list. Students learn to create arrays, read and change elements by index (starting at 0!), use `.length`, add and remove items at both ends (`push`, `pop`, `shift`, `unshift`), loop through arrays with `for` and `for...of`, and use the most common built-in methods (`includes`, `indexOf`, `join`, `slice`, `concat`, `reverse`, `sort`, `forEach`). The level ends with a Playlist Manager project that combines arrays with the loops, decisions and functions from Levels 3–5. Objects are deliberately **not** used yet — when two facts belong together (a song and its length), we use **parallel arrays**.',
  whyItMatters: 'Almost every real program works with lists: players in a game, messages in a chat, items in a basket, scores on a leaderboard. Arrays are where programming starts to feel powerful, because a short loop can now process 5 items or 5,000 with exactly the same code. Arrays are also the foundation for everything that follows: objects in Level 7 often live inside arrays, the DOM in Level 8 hands back lists of elements, and Level 9\'s `map`, `filter` and `reduce` are built on the loop patterns learned here.',
  goals: [
    'Explain what an array is and why one array beats many separate variables.',
    'Create arrays of strings, numbers, booleans, mixed values and empty arrays — and explain why `const` arrays can still change.',
    'Read and change any element with `array[index]`, remembering that indexes start at 0 and that a missing index gives `undefined`.',
    'Use `.length`, including `array[array.length - 1]` for the last item and `array.length === 0` for an empty check.',
    'Add and remove items with `push`, `pop`, `shift` and `unshift`, and know what each one returns.',
    'Loop through arrays with an indexed `for` loop and with `for...of`, and use the total, biggest, count and build-a-new-list patterns.',
    'Use `includes`, `indexOf`, `join`, `slice`, `concat`, `reverse`, `sort` and `forEach`, and say which of them change the original array.',
    'Build a multi-function console program (the Playlist Manager) that keeps parallel arrays in step.'
  ],
  prerequisites: [
    'Level 2: variables with `let` and `const`, strings, numbers, booleans, `+=` and `++`, `Math.floor`.',
    'Level 3: `if` / `else`, comparison operators, logical operators (`&&`, `||`, `!`), and truthy/falsy values.',
    'Level 4: `for` and `while` loops, `break`, and tracing a loop in a table.',
    'Level 5: functions with parameters and `return`, arrow functions, and scope (where variables live).'
  ],
  keyVocabulary: [
    { term: 'array', meaning: 'One variable that holds an ordered list of values, written in square brackets: `["Maya", "Leo"]`.' },
    { term: 'element', meaning: 'One value (item) inside an array.' },
    { term: 'index', meaning: 'The position number of an element. The first element is at index 0; the last is at `length - 1`.' },
    { term: '.length', meaning: 'A property that tells you how many elements an array has.' },
    { term: 'method', meaning: 'A function that belongs to a value, called with a dot, like `list.push("x")`.' },
    { term: 'return value', meaning: 'What a method gives back: `push` and `unshift` return the new length; `pop` and `shift` return the removed item.' },
    { term: 'mutate', meaning: 'To change the original array. `push`, `pop`, `shift`, `unshift`, `reverse` and `sort` mutate; `slice`, `concat` and `join` do not.' },
    { term: 'stack (LIFO)', meaning: 'Add and remove at the same end (`push` + `pop`): Last In, First Out, like a pile of plates.' },
    { term: 'queue (FIFO)', meaning: 'Join at the back and leave from the front (`push` + `shift`): First In, First Out, like a lunch queue.' },
    { term: 'for...of', meaning: 'A loop that hands you each value of an array in turn, without an index.' },
    { term: 'parallel arrays', meaning: 'Two arrays that line up by index, so `names[i]` and `scores[i]` describe the same thing.' },
    { term: 'callback', meaning: 'A function you pass into another function, like the arrow function given to `forEach`. Taught fully in Level 9.' }
  ],
  misconceptions: [
    { myth: 'The first item in an array is at index 1.', truth: 'Indexes start at **0**. The item at position *n* is at index *n − 1*, and the last index is `length - 1`.' },
    { myth: 'A `const` array can never change.', truth: '`const` only stops you **re-assigning** the name to a new array. You can still change, add and remove its elements.' },
    { myth: 'Asking for an index that does not exist causes an error.', truth: 'It quietly gives `undefined`. That is why off-by-one bugs can hide — always check your output.' },
    { myth: '`list[-1]` gives the last item.', truth: 'Not in JavaScript — it gives `undefined`. Use `list[list.length - 1]`.' },
    { myth: '`pop("sword")` removes the sword.', truth: '`pop()` ignores its brackets and always removes the **last** item. `shift()` likewise always removes the first.' },
    { myth: '`list = list.push(x)` is how you add an item.', truth: '`push` changes the array by itself and **returns the new length**, so this replaces the array with a number.' },
    { myth: 'If `indexOf` gives 0, the item was not found.', truth: '0 means it is the **first** item. "Not found" is `-1`. For yes/no questions use `includes`.' },
    { myth: '`sort()` sorts numbers from smallest to biggest.', truth: 'Plain `sort()` compares as text, so `[10, 9, 100, 1]` becomes `[1, 10, 100, 9]`. Use `sort((a, b) => a - b)` for numbers.' },
    { myth: '`const copy = original;` makes a copy of an array.', truth: 'It makes a second **name** for the same array. Use `original.slice()` to make a real copy.' }
  ],
  pacing: {
    explorer: 'Plan for about **3 weeks** (roughly 9–10 sessions). Lessons 6.1–6.5 can take one session each, but spend extra time on 6.3 (indexes) with physical props — cups, cards or chairs with 0, 1, 2… labels. Split 6.8 (loops) into two sessions: `for...of` with the total and count patterns first, then the indexed loop with the biggest and build-a-new-list patterns. Split 6.9 into two sessions as well (searching/joining, then slice/concat/reverse/sort/forEach). For the project, use the Explorer milestone and let them read and explain the finished `removeSong` and `moveSong`.',
    challenger: 'Plan for about **2 weeks** (roughly 6–7 sessions). Lessons 6.1 and 6.2 can be combined, as can 6.4 and 6.5, and 6.6 and 6.7 (stack vs queue makes a great single lesson). Use the deeper sections: reference behaviour (`const copy = original`), tracking the index of the biggest value, and sort compare functions. In the project, push for the challenger stretch features and ask them to justify every place `current` is updated.'
  },
  unplugged: [
    {
      title: 'The egg box array',
      text: 'Use an egg box (or six paper cups in a row) and label the cups 0 to 5. Put a slip of paper in each with a word or number. Call out instructions like "`box[2]`?", "`box[4] = "dog"`", "`box.length`?", "`box[box.length - 1]`?" and "`box[6]`?". Students act each one out: reading a slip, swapping a slip, counting, or showing an empty hand for `undefined`.'
    },
    {
      title: 'Plates vs queues',
      text: 'Students line up three soft toys. First play **stack**: `push` puts a toy on top of a pile, `pop` takes the top one. Then play **queue**: `push` joins the back of a line, `shift` serves the front, `unshift` lets a VIP jump to the front. After each round ask: "Who came out first — the first in or the last in?" Draw the push/pop/shift/unshift table on paper together.'
    },
    {
      title: 'Human loop',
      text: 'Write seven temperatures on sticky notes in a row. One student is "the loop": they walk along the row one note at a time. A second student holds a "total" card starting at 0 and updates it at each step; a third keeps a finger on the "hottest so far"; a fourth adds 1 to a "warm days" tally for every note at 18 or more. Afterwards, write the matching code for each job.'
    },
    {
      title: 'Card-deal shuffle',
      text: 'Number five playing cards 0 to 4 and lay them in a row. Deal the even-numbered positions into a new row first (0, 2, 4), then the odd ones (1, 3). Repeat with six cards. Ask students to predict the result before dealing — this is exactly the shuffle in the Playlist Manager project.'
    }
  ],
  assessment: 'A student is ready for Level 7 when they can, without help: (1) create an array and read, change and add elements, using `length - 1` for the last item; (2) predict the result **and return value** of `push`, `pop`, `shift` and `unshift`; (3) write a loop that totals an array, another that finds the biggest value, and another that builds a new array with `push`; (4) say which of `slice`, `reverse`, `sort` and `concat` change the original; and (5) explain how their Playlist Manager removes a song from the middle. A quick check: give them `const temps = [12, 18, 9, 21];` and ask for a program that prints the hottest temperature, the number of days above 10, and a new array of the temperatures doubled. Most of the Level 6 quizzes should score 4/5 or better.',
  revisionPlan: 'Use the flashcards from every Level 6 lesson in spaced-repetition sessions (5 minutes at the start of each lesson for the next two weeks). Revisit the four loop patterns (total, biggest, count, build a new list) by giving a fresh list each time — shopping prices, goals scored, minutes of reading — and asking for all four. Re-run the "predict the output" questions from lessons 6.3, 6.6 and 6.9, which cover the trickiest ideas (zero-based indexes, return values, and which methods mutate). Before starting Level 7, ask them to rebuild a small part of the Playlist Manager (for example `printPlaylist` and `addSong`) from a blank screen.',
  homeworkIdeas: [
    'Make an array of your 5 favourite films, games or books. Print the first, the last (using `.length`) and the whole list joined with " | ".',
    'Track a week of something real (minutes of reading, steps, glasses of water) in an array. Write a program that prints the total, the average, the best day and how many days hit your target.',
    'Write a "stack of homework" program: push three tasks, pop them one at a time and print "Done: <task>" until the stack is empty.',
    'Simulate a lunch queue: start with three names, let two more join, serve people with `shift` until the queue is empty, printing who is served each time.',
    'Write a function `countOf(list, item)` that returns how many times an item appears in an array, and test it on a list of colours with repeats.',
    'Add one extension of your choice to the Playlist Manager (for example `longestSong()` or `previousSong()`) and explain it to your teacher.'
  ]
});
