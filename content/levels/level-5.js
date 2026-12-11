JSA.levelGuide(5, {
  overview: 'Level 5 turns students from writers of long, top-to-bottom scripts into builders of **reusable mini-machines**. They start by recognising functions they already use (`console.log`, `Math.round`, `Number`), then learn to define and call their own, pass information in through **parameters and arguments**, and hand answers back with **`return`**. Next comes the modern **arrow function** shorthand, then **scope** — where variables live and who can see them. The level ends with a puzzle workshop of helper functions and the **Game Score Toolkit** project, where many small functions work together in a simulated game. No arrays or objects are used yet: everything is built from variables, strings, numbers, decisions and loops.',
  whyItMatters: 'Functions are the single most important building block in programming. Every later level depends on them: array methods and `forEach` take functions, object methods are functions, every click handler in the DOM is a function, and callbacks, promises and `async` code in Level 9 are all about passing functions around. Just as importantly, functions teach good thinking habits — breaking a big problem into small named steps, testing each piece, and keeping information flowing in through parameters and out through `return`. A student who really understands **console.log vs return** and **parameters vs arguments** will find the rest of the course far easier.',
  goals: [
    'Explain a function as a named, reusable mini-machine with input → process → output.',
    'Write function declarations with verb-based names and call them, tracing the flow of the program (jump in, run the body, jump back).',
    'Use parameters in definitions and arguments in calls, explaining the difference and predicting the effect of wrong order or missing arguments (`undefined`).',
    'Use `return` to hand back values, explain clearly how it differs from `console.log`, and use returned values in variables, calculations and `if` statements.',
    'Read and write arrow functions, including the one-line implicit return and the rule that curly braces need `return`.',
    'Explain global, function and block scope with the rule "inside can see out, outside cannot see in".',
    'Solve small problems by combining helper functions, and test them with edge cases.'
  ],
  prerequisites: [
    'Level 2: variables with `let`/`const`, strings (joining with `+`, `.length`, `.toLowerCase()`), numbers, `%`, `Math.round`/`Math.floor`, `undefined` and `typeof`.',
    'Level 3: comparisons, `if` / `else if` / `else`, and logical operators `&&` and `||`.',
    'Level 4: `for` and `while` loops, including counting backwards and looping over the characters of a string with `word[i]`.'
  ],
  keyVocabulary: [
    { term: 'function', meaning: 'A named, reusable block of code that does one job.' },
    { term: 'function declaration', meaning: 'Creating a function with `function name() { … }`.' },
    { term: 'call / invoke', meaning: 'Running a function by writing its name followed by `()`.' },
    { term: 'function body', meaning: 'The instructions inside the curly brackets of a function.' },
    { term: 'parameter', meaning: 'A named placeholder (input slot) in a function definition.' },
    { term: 'argument', meaning: 'The actual value passed into a function when it is called.' },
    { term: 'return', meaning: 'Hands a value back to where the function was called and ends the function.' },
    { term: 'return value', meaning: 'The value a function hands back; the call is replaced by it.' },
    { term: 'arrow function', meaning: 'A shorter way to write a function: `const double = n => n * 2;`' },
    { term: 'implicit return', meaning: 'An arrow function without curly braces automatically returns its expression.' },
    { term: 'scope', meaning: 'The part of a program where a variable exists and can be used.' },
    { term: 'global / local variable', meaning: 'Global: made outside all functions, visible everywhere. Local: made inside a function, visible only there.' },
    { term: 'block scope', meaning: '`let`/`const` made inside `{ }` only exist inside those curly brackets.' },
    { term: 'helper function', meaning: 'A small function with one job, used by other parts of the program.' },
    { term: 'edge case', meaning: 'An unusual input (0, "", equal numbers) used to test that a function really works.' }
  ],
  misconceptions: [
    { myth: 'Writing a function runs it.', truth: 'Defining a function only builds it. The body runs when the function is **called** with `name();`.' },
    { myth: '`blastOff;` runs the function — and since there is no error, it must have worked.', truth: 'Without `()` the function is only looked at, never run. It is a silent bug: nothing happens and no error appears.' },
    { myth: '`console.log` and `return` do the same thing.', truth: '`console.log` only shows a value to people. `return` hands the value back to the code so it can be stored and used. A function with no `return` gives back `undefined`.' },
    { myth: 'Parameters and arguments are the same thing.', truth: 'Parameters are the placeholders in the **definition**; arguments are the actual values in the **call**. (P = Placeholder, A = Actual value.)' },
    { myth: 'JavaScript matches arguments to parameters by name or meaning.', truth: 'Arguments are matched purely **by position**: first to first, second to second. A variable passed in does not need the same name as the parameter.' },
    { myth: 'Leaving out an argument causes an error.', truth: 'The parameter simply becomes `undefined`, which often produces strange output instead of an error.' },
    { myth: 'Code after `return` still runs.', truth: '`return` ends the function immediately; any lines after it in the same function are skipped.' },
    { myth: 'An arrow function with curly braces returns its value automatically.', truth: 'Only the brace-free one-line form returns automatically. With `{ }` you must write `return`, or you get `undefined`.' },
    { myth: 'A local variable remembers its value between calls.', truth: 'Every call creates fresh local variables. They are thrown away when the function ends.' },
    { myth: 'Making everything global is safer because every function can see it.', truth: 'Globals let any function change shared data, which causes hard-to-find bugs. Pass values in with parameters and send them out with `return`.' }
  ],
  pacing: {
    explorer: 'About 3 weeks, roughly 3 lessons per week, with plenty of unplugged role-play. Spend extra time on l5-3 (calling and flow), l5-5 (parameters vs arguments) and especially l5-6 (console.log vs return) — revisit return at the start of every later session. Keep functions to one or two parameters and one-line bodies at first. In l5-7 focus on the one-parameter, one-line arrow form. In l5-9 choose three puzzles only. For the project, aim for the Explorer milestone (three tools and Maya\'s first two rounds), then extend if time allows.',
    challenger: 'About 2 weeks, combining l5-1 to l5-3 into two sessions. Add the Challenger extras each lesson: hoisting (l5-2), the call stack (l5-3), default parameters (l5-4), checking for `undefined` (l5-5), early returns and nested calls (l5-6), function values and `typeof` (l5-7), shadowing (l5-8) and the faster palindrome check (l5-9). Expect the full project plus at least two extensions, and ask them to explain each function using the words parameter, argument and return.'
  },
  unplugged: [
    { title: 'Instruction cards (define vs call)', text: 'Write three "function" cards — **clap** (clap twice), **stomp** (stomp once), **spin** (turn around). Read out a "program" like: say hello, clap, stomp, clap, say goodbye. Students act it out. Discuss: the cards existing (defining) did nothing until their names were read out (calling); the same card was used twice; after each card they returned to the next line of the program.' },
    { title: 'The doubling machine (return vs console.log)', text: 'The teacher is the function `double`. A student gives an input. First the teacher **shouts** the answer, then asks the student to add 1 to it — they have nothing written down. Then the teacher **writes the answer on a sticky note** and hands it over; now they can add 1. Shouting = `console.log`; handing over the note = `return`.' },
    { title: 'Bus seats (parameters and arguments)', text: 'Put chairs in a row labelled with parameter names, e.g. `name` and `age`. Students holding value cards ("Zara", 12) are arguments and sit down in the order they are called. Try a wrong-order call (12 sits in `name`), a missing argument (an empty chair = `undefined`) and an extra argument (no chair, so they are ignored).' },
    { title: 'Nested boxes (scope)', text: 'Use a large box (global), a smaller box inside it (a function) and an envelope inside that (an `if` block). Put paper variables in each. A student "standing" in the envelope may read slips in every box around them; a student in the big box may not open the smaller ones. Practise the rule: inside can see out, outside cannot see in.' }
  ],
  assessment: 'A student is ready for Level 6 when they can, without help: (1) write a function with two parameters that **returns** a value, call it with arguments and store the result; (2) explain in their own words the difference between `console.log` and `return`, and between a parameter and an argument; (3) predict the output of a short program with two or three function calls, including a missing argument (`undefined`) and a function with no `return`; (4) convert a one-line function declaration into an arrow function; (5) explain why using a local variable outside its function gives a ReferenceError. A good practical check is completing the Game Score Toolkit (Explorers: the milestone version) and solving two l5-9 puzzles such as `countChar` and `maxOfThree`. Watch especially for helpers that print instead of return — if this still happens often, revisit l5-6 before moving on.',
  revisionPlan: 'Use the flashcards from every lesson in short daily spaced-repetition sessions (5 minutes). Week 1 after the level: redo the mini quizzes for l5-5, l5-6 and l5-8, and rewrite three earlier functions as arrow functions. Week 2: "predict the output" warm-ups mixing calls, missing arguments, `return` and scope — have students explain each answer aloud. Before starting Level 6, ask each student to build one new helper of their own choosing (for example a unit converter or a word checker), test it with three normal inputs and two edge cases, and present it. Keep coming back to the two key distinctions: console.log vs return, and parameter vs argument.',
  homeworkIdeas: [
    'Build a "unit converter kit": functions for kilometres to metres, minutes to seconds and hours to minutes, each returning a value, plus one function that uses two of them together.',
    'Write `greetingCard(name, occasion, from)` that prints a three-line card, then call it for three different people — including one call with a missing argument, and explain what happens.',
    'Find a long program from Level 3 or 4 and refactor it into at least three well-named helper functions. Write a comment above each one describing its input and output.',
    'Write `isLeapYear(year)` (divisible by 4, but not by 100 unless also by 400) and test it with 2024, 1900, 2000 and 2023.',
    'Create a "robot command" set: `moveForward(steps)`, `turn(direction)` and `beep(times)`, then write a short program that calls them to guide the robot through a pretend maze.',
    'Make a poster or comic strip explaining console.log vs return to a younger student.'
  ]
});
