JSA.levelGuide(8, {
  overview: 'Level 8 moves JavaScript out of the console and onto real web pages. Students learn that the browser turns HTML into a tree of objects (the DOM), how to read HTML elements, ids and classes, and how to grab elements with `getElementById`, `querySelector` and `querySelectorAll`. They then change text (`textContent`, `innerHTML`), change looks (`style`, `classList`), create and remove elements, and finally make pages react with event listeners, buttons and input boxes. The level ends with the **state → render** pattern (Lesson 8.11) and an Interactive Scoreboard project that uses every skill together.',
  whyItMatters: 'This is the moment programming becomes visible and personal: a click changes a colour, typing updates a page, a button adds an item to a list. Almost every website and web app works this way, so these skills are the bridge from "console exercises" to building real things. It also pays back all the earlier levels — variables, `if`, loops, functions, arrays and objects are suddenly used to drive something you can see. The state → render habit learned here is the same idea behind professional tools like React, and it is the foundation for every Level 10 project.',
  goals: [
    'Explain the DOM as a tree of objects built from HTML, using parent, child and sibling.',
    'Read HTML confidently: tags, attributes, nesting, and the difference between `id` and `class`.',
    'Grab elements with `getElementById`, `querySelector` and `querySelectorAll`, and handle `null` safely.',
    'Change text with `textContent` (and know when `innerHTML` is safe), and change looks with `style` and `classList`.',
    'Create elements with `createElement` + `appendChild`, build lists from arrays, and remove elements with `remove()`.',
    'Make pages interactive with `addEventListener` for clicks, hovers, key presses and typing, reading `input.value` safely.',
    'Organise an interactive page with state variables, a `render()` function and short handlers.'
  ],
  prerequisites: [
    'Levels 1–7 completed: variables, strings and `Number()`, `if`/`else`, loops, functions (including arrow functions), arrays with `forEach`, and objects with dot and bracket notation.',
    'Comfortable reading error messages calmly (Lesson 1.9) — DOM work produces new ones, especially "Cannot set properties of null".',
    'A little familiarity with what HTML and CSS are (Lesson 1.5) is helpful; Lesson 8.2 revises the HTML they need.'
  ],
  keyVocabulary: [
    { term: 'DOM', meaning: 'Document Object Model — the tree of objects the browser builds from the HTML. JavaScript changes the page by changing it.' },
    { term: 'element', meaning: 'One building block of a page, made from a tag, such as `<p>` or `<button>`.' },
    { term: 'id / class', meaning: 'An id is a unique name for one element; a class is a group name many elements can share.' },
    { term: 'selector', meaning: 'A CSS pattern that describes elements: `#id`, `.class`, `tag`, `parent child`.' },
    { term: 'NodeList', meaning: 'The list of elements returned by `querySelectorAll`. It has `length` and `forEach`.' },
    { term: 'textContent / innerHTML', meaning: 'The plain text inside an element / the HTML inside an element.' },
    { term: 'classList', meaning: 'The tool for adding, removing, toggling and checking an element\'s classes.' },
    { term: 'event / event listener', meaning: 'Something that happens (click, key press) / code that waits for it and runs a handler function.' },
    { term: 'event object', meaning: 'Details about an event passed to the handler, such as `event.target` and `event.key`.' },
    { term: 'state / render', meaning: 'The app\'s data kept in variables / a function that redraws the page from that data.' }
  ],
  misconceptions: [
    { myth: 'JavaScript changes the HTML file.', truth: 'JavaScript changes the DOM — the live model in the browser\'s memory. The file is untouched, which is why a refresh brings the original page back.' },
    { myth: 'You write `#` in `getElementById("#score")`.', truth: 'The `#` belongs to CSS selectors (`querySelector("#score")`). `getElementById` takes the plain id: `getElementById("score")`.' },
    { myth: '`querySelectorAll` gives you one element you can change directly.', truth: 'It gives a NodeList. Setting `textContent` on the list does nothing; loop with `forEach` and change each element.' },
    { myth: 'A number typed into an input box is a number.', truth: '`input.value` and `textContent` are always strings. Use `Number()` before doing maths, and check for empty text first because `Number("")` is `0`.' },
    { myth: '`button.addEventListener("click", doThing())` runs `doThing` on each click.', truth: 'The brackets run it once, immediately. Pass the function itself: `addEventListener("click", doThing)`.' },
    { myth: '`innerHTML` is just a better `textContent`.', truth: '`innerHTML` turns text into real HTML, which is dangerous with anything a user typed. Use `textContent` for text; `innerHTML` only for your own HTML (or `""` to clear).' },
    { myth: 'Once an element is created with `createElement`, it is on the page.', truth: 'It only exists in memory until you attach it with `appendChild` or `append`.' }
  ],
  pacing: {
    explorer: 'About 3 weeks (Weeks 18–20), roughly one lesson per session, with 8.9–8.11 and the project given two sessions each if needed. Start every lesson with the unplugged activity, run the example together, and change one thing at a time. Prioritise the core practice and explorer questions; leave challenger questions for later revision. In the project, build in milestones (one team and +1/−1 first). It is completely fine to repeat Lessons 8.3 and 8.9 — they are the foundations for everything else.',
    challenger: 'About 2–2½ weeks: two lessons per session for 8.1–8.4, then one per session from 8.5 onwards. Do every challenger practice question and the challenge in each lesson, and encourage them to read the Going Deeper sections (live vs static lists, event bubbling, `getComputedStyle`). Finish the project quickly and then pick two extensions, keeping everything inside the state → render pattern.'
  },
  unplugged: [
    {
      title: 'The human DOM tree',
      text: 'Write a tiny HTML page on paper (`h1`, `p`, `ul` with three `li`). Students stand in a tree shape holding cards: "document" at the top, then "html", "head" and "body", then the elements. Ask: "Who is the parent of the `li` items? Who are the siblings of the `h1`?" Then "change the DOM": swap the text on one card and ask whether the paper HTML changed (it did not).'
    },
    {
      title: 'Reception desk: getElementById and null',
      text: 'One student is reception with a stack of cards labelled with ids. The other asks for elements by id. Reception hands over the matching card — or says "null!" for a typo like "Score" instead of "score". Then the asker tries to "write on" the null (an empty hand) and everyone shouts the error: "Cannot set properties of null!"'
    },
    {
      title: 'Zoo announcements: selectors',
      text: 'Give out animal cards with classes on the back (`mammal`, `bird`, `reptile`) and an id on one ("lion"). Call out selectors: "#lion" (one card), ".bird — the first one only" (`querySelector`), "ALL .bird" (`querySelectorAll`, everyone stands), "ALL .fish" (nobody — an empty list, not a disaster).'
    },
    {
      title: 'Doorbell listeners',
      text: 'Give one student a card that says "When the bell rings, say BOO". Explain that handing over the card is `addEventListener` — nothing happens yet. Ring a bell (or clap) several times: the handler runs every time. Then hand over a card that says "say BOO" while shouting BOO straight away — that is the `greet()` brackets bug.'
    },
    {
      title: 'Referee notebook and scoreboard (state → render)',
      text: 'One student keeps a notebook with the score (state). Another draws a whiteboard scoreboard (render). Rule: the whiteboard can ONLY be redrawn by copying the notebook. Call out events ("Lions score 2!"); the referee updates the notebook first, then the artist redraws. Try breaking the rule (changing the board directly) and see how quickly they disagree.'
    }
  ],
  assessment: 'A student is ready for Level 9 when they can, without notes: (1) draw the DOM tree for a short HTML snippet; (2) grab an element by id and by selector, and debug a `null` caused by a wrong id; (3) change text, a style and a class; (4) build a list from an array with create → fill → add, and remove items; (5) make a button that reads an input box, validates it with `Number()`/empty checks, and updates the page; and (6) explain the state → render pattern in their own words. Use the end-of-lesson quizzes (aim for 4/5 or better), the challenge questions, and above all the scoreboard project: every requirement should work, and the student should be able to talk you through one click from listener to `render()`.',
  revisionPlan: 'Revise in three short blocks. **Block 1 — finding things (8.1–8.4):** redo the human DOM tree, then a 10-minute "selector speed round" writing selectors for a printed page. **Block 2 — changing things (8.5–8.8):** rebuild the shopping list from Lesson 8.7, then add a "remove last" and "clear" feature from 8.8, and a dark-mode class from 8.6. **Block 3 — reacting (8.9–8.11):** rebuild a mini app from scratch (a like button, then a tiny tracker with state and `render`). Use the flashcards for spaced repetition between sessions, and revisit any quiz question that was answered wrongly. Finish by rebuilding the scoreboard without looking, timing how long it takes.',
  homeworkIdeas: [
    'Build a "Pet Profile" page about a real or imaginary pet, then use JavaScript to fill in the name, age and favourite food from an object, and highlight the favourite food with a class.',
    'Make a "Compliment Machine": a button that shows a different kind message from an array each time it is clicked (cycle through with an index and `%`).',
    'Create a reading log: an input box and an Add button (plus Enter key) that adds book titles to a list, with a counter and a "clear all" button.',
    'Make a hover gallery: three emoji cards that reveal a fun fact on `mouseover` and hide it again on `mouseout`.',
    'Build a times-table practice page: show a question such as "7 × 8", read the answer from an input, validate it and show ✅ or ❌ with a coloured class.',
    'Add one extension to the Interactive Scoreboard (team name inputs, a history list or keyboard shortcuts) and explain the change to a family member.'
  ]
});
