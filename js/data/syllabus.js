/* =====================================================================
   JS Academy — Syllabus (single source of truth for course structure)
   Every lesson/project id here has a matching file:
     content/lessons/<id>.js   (lesson or project content)
     content/levels/level-<n>.js (teacher guide for the level)
   ===================================================================== */
(function (root) {
  'use strict';
  var JSA = (root.JSA = root.JSA || {});

  function L(id, title, short, minutes) {
    return { id: id, title: title, short: short, minutes: minutes || 45, type: 'lesson' };
  }
  function P(id, title, short, minutes) {
    return { id: id, title: title, short: short, minutes: minutes || 60, type: 'project' };
  }

  JSA.SYLLABUS = [
    {
      n: 1, title: 'Programming Foundations', emoji: '🧭', hue: 200, weeks: 'Weeks 1–2',
      badge: 'js-explorer',
      description: 'What programming really is, how the web works, and writing your very first lines of JavaScript.',
      lessons: [
        L('l1-1', 'What is Programming?', 'Computers follow instructions. A program is a step-by-step recipe.', 40),
        L('l1-2', 'What is JavaScript?', 'Meet the language of the web — and why it is a great first language.', 40),
        L('l1-3', 'Where is JavaScript Used?', 'Websites, games, apps, servers, robots and more.', 35),
        L('l1-4', 'How Websites Work', 'Browsers, servers and what happens when you visit a web address.', 40),
        L('l1-5', 'HTML, CSS and JavaScript', 'The three friends of the web: structure, style and behaviour.', 45),
        L('l1-6', 'Setting Up Your Coding Space', 'The Academy playground, the browser console and VS Code.', 45),
        L('l1-7', 'Your First JavaScript Program', 'Write it, run it, change it — your first real code.', 45),
        L('l1-8', 'Talking with console.log()', 'Print messages, numbers and simple sums to the console.', 45),
        L('l1-9', 'Understanding Errors', 'Bugs are normal. Read error messages like a detective.', 50),
        P('l1-p', 'Project: Robot Introduction', 'Program a robot that introduces itself in the console.', 50)
      ]
    },
    {
      n: 2, title: 'JavaScript Fundamentals', emoji: '🧱', hue: 45, weeks: 'Weeks 3–5',
      badge: 'variable-master',
      description: 'Store information in variables and work with text, numbers and true/false values.',
      lessons: [
        L('l2-1', 'Variables: Labelled Boxes', 'Store information in named boxes and change it later.', 45),
        L('l2-2', 'let, const and var', 'Choose the right keyword for boxes that change — and ones that never do.', 45),
        L('l2-3', 'Data Types', 'Text, numbers, true/false, undefined and null — and typeof.', 45),
        L('l2-4', 'Strings', 'Work with text: quotes, joining, length and handy string methods.', 50),
        L('l2-5', 'Numbers', 'Whole numbers, decimals, NaN, and the Math helpers.', 45),
        L('l2-6', 'Booleans', 'Values that are only ever true or false.', 40),
        L('l2-7', 'Operators', 'Assignment, +=, ++, joining with + and the typeof operator.', 45),
        L('l2-8', 'Arithmetic Operations', '+ − × ÷, remainder %, powers ** and the order of operations.', 50),
        L('l2-9', 'Comments', 'Leave notes in your code for humans (and future you).', 35),
        L('l2-10', 'Type Conversion', 'Turn text into numbers and numbers into text — on purpose.', 45),
        P('l2-p', 'Project: Snack Shop Bill Calculator', 'Calculate a snack order with totals, change and a receipt.', 60)
      ]
    },
    {
      n: 3, title: 'Making Decisions', emoji: '🔀', hue: 280, weeks: 'Weeks 6–8',
      badge: 'decision-maker',
      description: 'Teach programs to make choices with comparisons, if/else and logical operators.',
      lessons: [
        L('l3-1', 'Comparison Operators', 'Ask questions with >, <, >=, <=, === and !==.', 45),
        L('l3-2', 'if Statements', 'Run code only when something is true.', 45),
        L('l3-3', 'else Statements', 'Give your program a plan B.', 40),
        L('l3-4', 'else if Chains', 'Choose between many options in order.', 50),
        L('l3-5', 'Logical Operators', 'Combine questions with && (and), || (or) and ! (not).', 50),
        L('l3-6', 'Nested Conditions', 'Decisions inside decisions — and how to keep them tidy.', 45),
        L('l3-7', 'switch Statements', 'Pick from a menu of exact matches.', 45),
        L('l3-8', 'Real-Life Decision Programs', 'Truthy and falsy values and full decision-making programs.', 55),
        P('l3-p', 'Project: Theme Park Ride Checker', 'Decide who can ride, ticket prices and fast-pass rules.', 60)
      ]
    },
    {
      n: 4, title: 'Loops', emoji: '🔁', hue: 160, weeks: 'Weeks 9–10',
      badge: 'loop-champion',
      description: 'Make the computer repeat work for you — counting, patterns and games.',
      lessons: [
        L('l4-1', 'What Are Loops?', 'Why repeating is a computer superpower.', 40),
        L('l4-2', 'for Loops', 'Repeat code a set number of times.', 50),
        L('l4-3', 'while Loops', 'Repeat while something is still true.', 45),
        L('l4-4', 'do...while Loops', 'Always run at least once, then check.', 40),
        L('l4-5', 'break', 'Jump out of a loop early.', 40),
        L('l4-6', 'continue', 'Skip one turn of a loop and carry on.', 40),
        L('l4-7', 'Nested Loops', 'Loops inside loops for grids and patterns.', 50),
        L('l4-8', 'Loop Challenges', 'Put loops to work on classic puzzles.', 55),
        P('l4-p', 'Project: Times Table Trainer', 'Generate times tables, patterns and a mini maths quiz.', 60)
      ]
    },
    {
      n: 5, title: 'Functions', emoji: '🧩', hue: 330, weeks: 'Weeks 11–13',
      badge: 'function-expert',
      description: 'Package code into reusable machines that take inputs and give back answers.',
      lessons: [
        L('l5-1', 'What Are Functions?', 'Reusable mini-machines with a name.', 40),
        L('l5-2', 'Creating Functions', 'Write your own function declarations.', 45),
        L('l5-3', 'Calling Functions', 'Make a function run — as many times as you like.', 40),
        L('l5-4', 'Parameters', 'Give your function input slots.', 45),
        L('l5-5', 'Arguments', 'Pass real values into those input slots.', 45),
        L('l5-6', 'Return Values', 'Get an answer back out of a function.', 50),
        L('l5-7', 'Arrow Functions', 'A shorter, modern way to write functions.', 45),
        L('l5-8', 'Scope', 'Where variables live and who can see them.', 50),
        L('l5-9', 'Function Challenges', 'Solve puzzles by building helper functions.', 55),
        P('l5-p', 'Project: Game Score Toolkit', 'Build a set of functions that power a game scoreboard.', 60)
      ]
    },
    {
      n: 6, title: 'Arrays', emoji: '📚', hue: 20, weeks: 'Weeks 14–15',
      badge: 'array-ace',
      description: 'Store lists of things and process them one by one.',
      lessons: [
        L('l6-1', 'What Are Arrays?', 'One variable that holds a whole list.', 40),
        L('l6-2', 'Creating Arrays', 'Build lists of strings, numbers and more.', 40),
        L('l6-3', 'Accessing Array Elements', 'Use index numbers (starting at 0!) to grab items.', 45),
        L('l6-4', 'Changing Elements', 'Swap out items in a list.', 40),
        L('l6-5', 'Array Length', 'Count items and find the last one.', 40),
        L('l6-6', 'push() and pop()', 'Add and remove items at the end.', 45),
        L('l6-7', 'shift() and unshift()', 'Add and remove items at the start.', 45),
        L('l6-8', 'Looping Through Arrays', 'Visit every item with for and for...of.', 50),
        L('l6-9', 'Basic Array Methods', 'includes, indexOf, join, slice, reverse and concat.', 55),
        P('l6-p', 'Project: Playlist Manager', 'Manage a music playlist with adding, removing and shuffling.', 60)
      ]
    },
    {
      n: 7, title: 'Objects', emoji: '🗂️', hue: 250, weeks: 'Weeks 16–17',
      badge: 'object-architect',
      description: 'Describe real things in code using properties, values and methods.',
      lessons: [
        L('l7-1', 'Understanding Objects', 'Group related information about one thing.', 45),
        L('l7-2', 'Properties', 'Name the facts an object holds.', 40),
        L('l7-3', 'Values', 'Any kind of data can be a property value — even lists.', 40),
        L('l7-4', 'Accessing Object Properties', 'Dot notation and bracket notation.', 45),
        L('l7-5', 'Changing Properties', 'Update, add and delete properties.', 45),
        L('l7-6', 'Object Methods', 'Functions that live inside objects — and the keyword this.', 50),
        L('l7-7', 'Nested Objects', 'Objects inside objects, and arrays of objects.', 50),
        L('l7-8', 'Real-World Object Examples', 'Model real things and loop through objects.', 55),
        P('l7-p', 'Project: Football Card Collection', 'Build, search and rank a collection of player cards.', 60)
      ]
    },
    {
      n: 8, title: 'DOM Manipulation', emoji: '🖱️', hue: 190, weeks: 'Weeks 18–20',
      badge: 'dom-developer',
      description: 'Use JavaScript to change web pages and react to clicks and typing.',
      lessons: [
        L('l8-1', 'What is the DOM?', 'The page as a family tree JavaScript can talk to.', 45),
        L('l8-2', 'Understanding HTML Elements', 'Tags, attributes, ids and classes.', 45),
        L('l8-3', 'getElementById()', 'Grab one element by its id.', 45),
        L('l8-4', 'querySelector()', 'Find elements with CSS selectors.', 45),
        L('l8-5', 'Changing Text', 'Update what the page says with textContent.', 45),
        L('l8-6', 'Changing Styles', 'Change colours and sizes with style and classList.', 50),
        L('l8-7', 'Creating HTML Elements', 'Build brand-new elements and add them to the page.', 50),
        L('l8-8', 'Removing Elements', 'Take elements off the page.', 40),
        L('l8-9', 'Event Listeners', 'Make the page listen and react.', 50),
        L('l8-10', 'Button Click Events', 'Buttons, input boxes and reading what users type.', 50),
        L('l8-11', 'Interactive Web Pages', 'Combine everything into a page that feels alive.', 60),
        P('l8-p', 'Project: Interactive Scoreboard', 'A two-team scoreboard with buttons, colours and a winner.', 60)
      ]
    },
    {
      n: 9, title: 'Advanced JavaScript Foundations', emoji: '🚀', hue: 12, weeks: 'Weeks 21–23',
      badge: 'modern-js',
      description: 'Modern JavaScript tools: template literals, array superpowers, errors, JSON, storage and async code.',
      lessons: [
        L('l9-1', 'Template Literals', 'Build strings with backticks and ${ } placeholders.', 40),
        L('l9-2', 'Destructuring', 'Unpack values from arrays and objects in one line.', 45),
        L('l9-3', 'Spread Operator', 'Copy and combine arrays and objects with ...', 45),
        L('l9-4', 'Rest Parameters', 'Let functions accept any number of arguments.', 40),
        L('l9-5', 'Callbacks', 'Pass a function to another function.', 50),
        L('l9-6', 'map() and filter()', 'Transform lists and pick out what you need.', 55),
        L('l9-7', 'reduce()', 'Boil a whole list down to one value.', 50),
        L('l9-8', 'try and catch', 'Handle errors gracefully instead of crashing.', 45),
        L('l9-9', 'JSON', 'The text format for saving and sharing data.', 45),
        L('l9-10', 'Local Storage', 'Make your web pages remember things.', 50),
        L('l9-11', 'Promises', 'Code that finishes later — and how to wait for it.', 55),
        L('l9-12', 'async and await', 'Write waiting code that reads like normal code, and fetch data.', 55),
        P('l9-p', 'Project: Movie Night Picker', 'Filter a movie collection and save favourites that survive a refresh.', 70)
      ]
    },
    {
      n: 10, title: 'Real Projects', emoji: '🏆', hue: 140, weeks: 'Weeks 24–26',
      badge: 'project-builder',
      description: 'Build complete, real web apps and games that combine everything you have learned.',
      lessons: [
        P('l10-1', 'Counter App', 'Up, down, reset — with colour feedback and limits.', 50),
        P('l10-2', 'Digital Clock', 'A live ticking clock with a date and 12/24-hour switch.', 50),
        P('l10-3', 'Personal Calculator', 'A working calculator with buttons and a display.', 70),
        P('l10-4', 'Number Guessing Game', 'Guess the secret number with hints and a score.', 60),
        P('l10-5', 'Rock Paper Scissors', 'Play against the computer and keep score.', 60),
        P('l10-6', 'Random Password Generator', 'Generate strong passwords with options.', 60),
        P('l10-7', 'To-Do List App', 'Add, tick off and delete tasks that are saved forever.', 70),
        P('l10-8', 'Quiz Application', 'A multiple-choice quiz with scoring and results.', 70),
        P('l10-9', 'Weather App (API)', 'Fetch real live weather for any city.', 70),
        P('l10-10', 'Personal Portfolio Website', 'Your own web page showing off your projects.', 80),
        P('l10-11', 'Interactive Mini-Game', 'Star Catcher: a timed clicking game with levels.', 80),
        P('l10-12', 'Final Capstone: Student Marks Calculator', 'Combine everything into a complete marks and report-card app.', 90)
      ]
    }
  ];

  /* The eight final projects students build independently (Section 12) */
  JSA.FINAL_PROJECTS = ['l10-3', 'l10-8', 'l10-7', 'l10-4', 'l10-5', 'l10-12', 'l10-10', 'l10-11'];

  /* ---- Helpers ---- */
  JSA.syllabus = {
    all: function () {
      var out = [];
      JSA.SYLLABUS.forEach(function (lv) {
        lv.lessons.forEach(function (ls, i) {
          out.push(Object.assign({ level: lv.n, index: i }, ls));
        });
      });
      return out;
    },
    get: function (id) {
      for (var i = 0; i < JSA.SYLLABUS.length; i++) {
        var lv = JSA.SYLLABUS[i];
        for (var j = 0; j < lv.lessons.length; j++) {
          if (lv.lessons[j].id === id) return Object.assign({ level: lv.n, index: j }, lv.lessons[j]);
        }
      }
      return null;
    },
    level: function (n) {
      return JSA.SYLLABUS.filter(function (lv) { return lv.n === n; })[0] || null;
    },
    levelOf: function (id) {
      var m = /^l(\d+)-/.exec(id);
      return m ? Number(m[1]) : null;
    },
    order: function () { return JSA.syllabus.all().map(function (x) { return x.id; }); },
    next: function (id) {
      var o = JSA.syllabus.order(); var i = o.indexOf(id);
      return i >= 0 && i < o.length - 1 ? o[i + 1] : null;
    },
    prev: function (id) {
      var o = JSA.syllabus.order(); var i = o.indexOf(id);
      return i > 0 ? o[i - 1] : null;
    },
    number: function (id) {
      var s = JSA.syllabus.get(id);
      if (!s) return '';
      return s.type === 'project' && s.level !== 10 ? s.level + '.★' : s.level + '.' + (s.index + 1);
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
