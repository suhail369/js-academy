/* =====================================================================
   JS Academy — 26-week teaching timetable (6 months)
   3 sessions a week + 1 short weekend revision session.
   Every syllabus id (lessons AND projects) is taught in exactly one
   session's `teach` array, in course order.
   ===================================================================== */
(function () {
  'use strict';
  var JSA = (window.JSA = window.JSA || {});

  JSA.SCHEDULE = {
    overview: {
      sessionsPerWeek: 3,
      minutesPerSession: '45–60',
      revision: 'One 20–30 minute revision session every week (e.g. at the weekend)',
      notes: [
        'Teach both students together. Everyone hears the same explanation and watches the same demo — only the practice is split. The **Explorer** path is steadier and more visual with extra repetition; the **Challenger** path is faster with harder, multi-step problems.',
        'Choose each student\'s path by how they are doing **right now**, not by age. Switch paths whenever it makes sense: a student can be an Explorer for loops and a Challenger for objects. Review the choice at the end of every level.',
        'Every session has the same rhythm: warm-up and recap (5 min) → teach (10–20 min) → live demo (5–10 min) → hands-on practice (15–20 min) → wrap-up with one "exit question" (5 min). Add a 2–3 minute movement break in any session longer than 45 minutes.',
        'Lesson times on the website are for working through a whole lesson, including every practice question. When a session pairs two lessons, teach and demo the core of both, do the core practice together, and set the rest as homework.',
        'Students type the code themselves. Resist taking the keyboard: point, ask questions, and let them fix their own bugs. Ask them to **predict** the output before every run.',
        'Missed a session? Do not cram two sessions into one. Use the weekend revision slot to teach the missed lesson, or push the whole timetable back a week — finishing in 27 or 28 weeks is still a great result.',
        'Slow down when: quiz scores drop below 70% for two lessons in a row, a student cannot explain the previous lesson in their own words, or they copy code without being able to say what it will do. Add a revision session (flashcards, redo wrong quiz questions, Playground tinkering) before moving on.',
        'Speed up carefully: if both students score 90%+ and finish the Challenger questions easily, spend the spare time on project extensions and the Playground examples rather than racing ahead.',
        'Projects are where learning sticks. Let students struggle a little, give hints before answers, and always end a project session with a short "show and tell" of the working result.',
        'Celebrate! Award the level badge at the end of each level, keep a wall (or folder) of finished projects, and make a fuss of the halfway point (week 13) and the final show and tell (week 26).'
      ]
    },

    months: [
      { n: 1, title: 'Hello, Code!', focus: 'Weeks 1–4: what programming is, how the web works, first programs with console.log(), reading errors calmly, then variables, data types, strings and numbers.' },
      { n: 2, title: 'Storing and Deciding', focus: 'Weeks 5–8: finishing the fundamentals (operators, arithmetic, type conversion) and the Snack Shop project, then making decisions with if/else, logical operators and switch — and a first loop.' },
      { n: 3, title: 'Repeat and Reuse', focus: 'Weeks 9–13: loops of every kind, then functions with inputs, return values, arrow functions and scope. Ends with the halfway celebration and the first steps into arrays.' },
      { n: 4, title: 'Lists and Things', focus: 'Weeks 14–17: arrays and objects for storing real data, the Playlist Manager and Football Card Collection projects, and a first look at the DOM.' },
      { n: 5, title: 'Pages That Come Alive', focus: 'Weeks 18–22: changing web pages with JavaScript, reacting to clicks and typing, the Interactive Scoreboard, then modern JavaScript: template literals, map/filter/reduce, JSON, local storage and promises.' },
      { n: 6, title: 'Real Apps and the Big Finish', focus: 'Weeks 23–26: async code and live data, then building complete apps and games, the Final Capstone and a show and tell celebration.' }
    ],

    weeks: [
      /* ============================ MONTH 1 ============================ */
      {
        week: 1, month: 1, title: 'Hello, Programming!', levels: [1],
        goals: [
          'Explain that a program is a list of exact, step-by-step instructions.',
          'Say what JavaScript is and name places where it is used.',
          'Describe what happens when you visit a website.',
          'Know the jobs of HTML, CSS and JavaScript, and find their way around the Academy Playground.'
        ],
        sessions: [
          {
            n: 1, title: 'Computers Follow Instructions', teach: ['l1-1', 'l1-2'], minutes: 60,
            plan: 'Welcome (5 min): tour the Academy website together and explain the Explorer and Challenger paths. Teach (15 min): Lesson 1.1 (What is Programming?) — play the robot sandwich game: the students give you instructions and you follow them exactly (and badly!). Break (3 min). Teach (15 min): Lesson 1.2 (What is JavaScript?) — read the explanation together and look at a website they use every day. Practice (17 min): practice questions for both lessons. Wrap-up (5 min): exit question — "Why do computers need exact instructions?"',
            demo: [
              'Robot sandwich game: follow their instructions literally ("put the bread on the plate" — put the whole loaf on)',
              'Open any website, right-click → Inspect, and show that every page is made of code',
              'Type 2 + 2 into the browser console to show JavaScript answering straight away'
            ],
            exercises: {
              explorer: 'Lesson 1.1 and 1.2 practice: core + Explorer questions. Then write a "brush your teeth" algorithm on paper in 8 clear steps.',
              challenger: 'Lesson 1.1 and 1.2 practice: core + Challenger questions and both Challenges. Then write instructions for a robot that can only "move forward 1" and "turn right" to walk around a square.'
            }
          },
          {
            n: 2, title: 'JavaScript in the Wild', teach: ['l1-3', 'l1-4'], minutes: 55,
            plan: 'Warm-up (5 min): recap — "What is a program? What is JavaScript?" Teach (15 min): Lesson 1.3 (Where is JavaScript Used?) — list the apps, games and gadgets they use and guess which ones use JavaScript. Break (2 min). Teach (15 min): Lesson 1.4 (How Websites Work) — act it out: one student is the browser, one is the server, passing paper "files" (HTML, CSS, JS). Practice (13 min): practice questions and quizzes. Wrap-up (5 min): "What does a server do?"',
            demo: [
              '"Where is JavaScript?" hunt: websites, browser games, phone apps, smart TVs',
              'Role-play: the browser asks for a page, the server sends back HTML, CSS and JavaScript on paper',
              'Point at a web address in the address bar and explain each part'
            ],
            exercises: {
              explorer: 'Lesson 1.3 and 1.4 practice: core + Explorer questions. Draw the browser → server → browser journey with arrows.',
              challenger: 'Lesson 1.3 and 1.4 practice: core + Challenger questions and both Challenges. Explain what might go wrong if the server is switched off.'
            }
          },
          {
            n: 3, title: 'The Three Friends of the Web', teach: ['l1-5', 'l1-6'], minutes: 60,
            plan: 'Warm-up (5 min): quick-fire quiz on browsers and servers. Teach (15 min): Lesson 1.5 (HTML, CSS and JavaScript) — a house: HTML is the walls, CSS is the paint, JavaScript is the electricity. Break (3 min). Teach (20 min): Lesson 1.6 (Setting Up Your Coding Space) — tour the Academy Playground (HTML, CSS and JS panels, the Run button, the console) and open the browser console. Practice (12 min): each student changes the words and colours in a Playground example and runs it. Wrap-up (5 min): "Which friend would you need to make a button do something?"',
            demo: [
              'Open the "Colour Changer" Playground example: delete the CSS, run it, then put it back — then delete the JavaScript and try the buttons',
              'Find the Run button and the console panel together',
              'Optional: show VS Code if it is installed, but the Playground is all they need for now'
            ],
            exercises: {
              explorer: 'Lesson 1.5 and 1.6 practice: core + Explorer questions. Label a printed web page with "HTML", "CSS" and "JS" stickers.',
              challenger: 'Lesson 1.5 and 1.6 practice: core + Challenger questions and both Challenges. Change three different things in a Playground example and explain which friend each change belonged to.'
            }
          }
        ],
        revision: {
          title: 'Week 1 revision: programs and the web',
          activities: [
            'Flashcards for Lessons 1.1–1.6 (about 5 minutes)',
            'Redo any quiz questions answered wrongly this week',
            'Draw "how a website reaches my screen" from memory and label it',
            'Quick-fire "HTML, CSS or JavaScript?": call out a job (a big title, a red background, a button that counts clicks) and they shout the right friend'
          ]
        },
        homework: {
          explorer: 'Write instructions for making a glass of squash and ask a family member to follow them exactly like a robot. Spot three places JavaScript is used at home.',
          challenger: 'Write the robot squash instructions, test them on a family member, then improve them. Explore the Playground and write down what each panel does.'
        },
        evaluate: 'Both students should explain "a program is a list of exact instructions" in their own words and name the three friends of the web and their jobs. Quiz target: ≥70% on each lesson quiz. Signs they need revision: mixing up HTML and JavaScript, or thinking the computer "knows what you mean".'
      },
      {
        week: 2, month: 1, title: 'First Lines of Code', levels: [1],
        goals: [
          'Write, run and change a JavaScript program in the Playground.',
          'Use console.log() to print text, numbers and simple sums.',
          'Read an error message calmly and use it to find a bug.',
          'Finish the Robot Introduction project.'
        ],
        sessions: [
          {
            n: 1, title: 'My First Program', teach: ['l1-7', 'l1-8'], minutes: 60,
            plan: 'Warm-up (5 min): "HTML, CSS or JavaScript?" quick-fire. Teach (15 min): Lesson 1.7 (Your First JavaScript Program) — type the first program together, run it, then change one thing at a time. Break (3 min). Teach (15 min): Lesson 1.8 (Talking with console.log()) — text needs quotes, numbers do not, and the computer can do sums for you. Practice (17 min): core practice for both lessons. Wrap-up (5 min): each student shows one line they wrote and predicts its output before running it.',
            demo: [
              'Open the "Hello, World!" Playground example, run it, then change the message',
              'Show the difference between console.log("2 + 3") and console.log(2 + 3)',
              'Open the "About Me" Playground example and swap in your own details'
            ],
            exercises: {
              explorer: 'Lesson 1.7 and 1.8 practice: core + Explorer questions. Change every line of "About Me" so it is about them.',
              challenger: 'Lesson 1.7 and 1.8 practice: core + Challenger questions and both Challenges. Use console.log() to work out how many minutes are in a week (7 * 24 * 60).'
            }
          },
          {
            n: 2, title: 'Bug Detectives', teach: ['l1-9'], minutes: 50,
            plan: 'Warm-up (5 min): predict the output of three console.log() lines written on paper. Teach (15 min): Lesson 1.9 (Understanding Errors) — bugs are normal; read the message like a detective: what kind of error, and which line? Demo (10 min): break working code on purpose and read each error together. Practice (15 min): practice questions — fix the broken programs. Wrap-up (5 min): "What are the first two things you do when you see red text?"',
            demo: [
              'Delete a closing quote, delete a bracket, and misspell console.log as consle.log — read each error out loud',
              'Show that the line number in the error points at (or near) the problem',
              '"Bug swap": each student secretly breaks one line and the other finds it'
            ],
            exercises: {
              explorer: 'Lesson 1.9 practice: core + Explorer questions. Start a "bug diary": write down each error they meet and how they fixed it.',
              challenger: 'Lesson 1.9 practice: core + Challenger questions and the Challenge. Then make three buggy programs for their partner to fix.'
            }
          },
          {
            n: 3, title: 'Project: Robot Introduction', teach: ['l1-p'], minutes: 55,
            plan: 'Warm-up (5 min): one round of bug swap. Introduce (5 min): read the mission briefing and requirements together. Build (35 min): students follow the project steps; give hints before answers. Explorer students finish the simpler milestone first; Challenger students add extension challenges. Show and tell (10 min): each student runs their robot and explains one line of their code.',
            demo: [
              'Model how to tick off each requirement as you test it',
              'Show the finished solution only AFTER students have had a good try'
            ],
            exercises: {
              explorer: 'Robot Introduction: the Explorer milestone (a robot that says its name, age and one fun fact), then as many requirements as time allows.',
              challenger: 'Robot Introduction: all requirements plus at least two extension challenges.'
            }
          }
        ],
        revision: {
          title: 'Level 1 review: console.log() and bugs',
          activities: [
            'Flashcards for Lessons 1.7–1.9 and the Robot Introduction project',
            'Redo wrong quiz questions from every Level 1 lesson',
            'Predict-the-output: five console.log() lines mixing text, numbers and sums',
            'Bug hunt: fix three short broken programs (missing quote, missing bracket, misspelt console)'
          ]
        },
        homework: {
          explorer: 'Add three more facts to the robot. Rewrite the "About Me" example from memory without looking.',
          challenger: 'Give the robot a "maths skill" that prints five sums it can do. Write a short poem with one console.log() per line.'
        },
        evaluate: 'Each student should write and run console.log() lines without help and fix a missing quote or bracket by reading the error. Quiz target: ≥70% on Lessons 1.7–1.9. The project must meet its requirements (the Explorer version is fine). Needs revision if: numbers are put in quotes but expected to add up, or error messages cause panic — do extra bug hunts at the weekend.',
        milestone: 'Level 1 complete: Robot Introduction project — award the JS Explorer badge 🧭'
      },
      {
        week: 3, month: 1, title: 'Labelled Boxes', levels: [2],
        goals: [
          'Create variables with let and change their values.',
          'Choose between let and const, and recognise var in older code.',
          'Name the main data types and check them with typeof.'
        ],
        sessions: [
          {
            n: 1, title: 'Variables: Labelled Boxes', teach: ['l2-1'], minutes: 50,
            plan: 'Warm-up (5 min): show the Robot Introduction again and ask "If the robot\'s name changed, how many lines would we need to edit?" Teach (15 min): Lesson 2.1 (Variables: Labelled Boxes) with real boxes or envelopes — the label is the name, the card inside is the value. Demo (10 min): run the lesson example, change the value and predict the output. Practice (15 min): practice questions. Wrap-up (5 min): "What does = mean in JavaScript?" (put this value into the box).',
            demo: [
              'Envelopes labelled score, playerName and lives — swap the cards inside to show changing a value',
              'Run the lesson example; change score = 10 to score = 99 and predict the output first',
              'Rename the Level 1 robot using a variable so the name only appears once'
            ],
            exercises: {
              explorer: 'Lesson 2.1 practice: core + Explorer questions. Make three variables about their favourite game and print them.',
              challenger: 'Lesson 2.1 practice: core + Challenger questions and the Challenge. Swap the values of two variables using a third "spare" box.'
            }
          },
          {
            n: 2, title: 'Boxes That Never Change', teach: ['l2-2'], minutes: 45,
            plan: 'Warm-up (5 min): flashcards for Lesson 2.1. Teach (15 min): Lesson 2.2 (let, const and var) — an open box (let) versus a locked box (const); var is the old way they may see online. Demo (8 min): try to change a const and read the error together. Practice (12 min): practice questions. Wrap-up (5 min): "Should a birthday be let or const? What about a score?"',
            demo: [
              'Open the "Variables Party" Playground example: which boxes are let, which are const, and why?',
              'Change a const on purpose and read the error message',
              'Card sort: number of lives, your birthday, current level, the name of the game — let or const?'
            ],
            exercises: {
              explorer: 'Lesson 2.2 practice: core + Explorer questions. Sort ten value cards into "let" and "const" piles.',
              challenger: 'Lesson 2.2 practice: core + Challenger questions and the Challenge. Explain to their partner why var is avoided today.'
            }
          },
          {
            n: 3, title: 'What Type Is It?', teach: ['l2-3'], minutes: 50,
            plan: 'Warm-up (5 min): let-or-const quick-fire. Teach (15 min): Lesson 2.3 (Data Types) — strings, numbers, booleans, undefined and null as different kinds of things in boxes. Break (2 min). Demo (10 min): use typeof on lots of values, predicting first. Practice (15 min): practice questions. Wrap-up (3 min): "Is "7" the same as 7?"',
            demo: [
              'typeof "hello", typeof 42, typeof true, typeof undefined — predict, then run',
              'An empty box nobody filled (undefined) versus a box left empty on purpose (null)',
              'Sneak peek: console.log("7" + 1) versus console.log(7 + 1) — this is why types matter'
            ],
            exercises: {
              explorer: 'Lesson 2.3 practice: core + Explorer questions. Make one variable of each type about themselves.',
              challenger: 'Lesson 2.3 practice: core + Challenger questions and the Challenge. Predict typeof for eight tricky values such as "true", "", 0 and null.'
            }
          }
        ],
        revision: {
          title: 'Week 3 revision: variables and types',
          activities: [
            'Flashcards for Lessons 2.1–2.3',
            'Redo wrong quiz questions',
            'Box game: one student says a value, the other says its data type and whether it should be let or const',
            'Predict-the-output: a variable that changes three times — what prints at the end?'
          ]
        },
        homework: {
          explorer: 'Write a "My Profile" program with at least five variables (at least one of each type) and print them all.',
          challenger: 'Write the "My Profile" program, then add a birthday: change age with age = age + 1 and print it before and after.'
        },
        evaluate: 'Look for let used only once per variable, const chosen for things that never change, and confident use of typeof. Quiz target: ≥70% on Lessons 2.1–2.3. Needs revision if a student writes let every time they change a value, or reads = as "is equal to".'
      },
      {
        week: 4, month: 1, title: 'Words and Numbers', levels: [2],
        goals: [
          'Join strings with + and use string tools such as length and toUpperCase().',
          'Work with whole numbers, decimals and the Math helpers.',
          'Store yes/no facts in booleans.',
          'Use assignment shortcuts such as +=, ++ and --.'
        ],
        sessions: [
          {
            n: 1, title: 'Playing with Text', teach: ['l2-4'], minutes: 55,
            plan: 'Warm-up (5 min): data-type quick-fire. Teach (15 min): Lesson 2.4 (Strings) — quotes, joining with +, .length and handy methods. Demo (10 min): the "String Fun" Playground example. Break (3 min). Practice (17 min): practice questions. Wrap-up (5 min): "Why does "Sam" + "Lee" print SamLee, and how do we fix it?"',
            demo: [
              'Open the "String Fun" Playground example and change the animal',
              'Build a name badge by joining a first name, a space and a last name — then forget the space on purpose',
              'Count the letters in each student\'s name with .length'
            ],
            exercises: {
              explorer: 'Lesson 2.4 practice: core + Explorer questions. Print their name in capitals and count its letters.',
              challenger: 'Lesson 2.4 practice: core + Challenger questions and the Challenge. Build a "superhero name" from pieces of two strings using slice().'
            }
          },
          {
            n: 2, title: 'Numbers and True/False', teach: ['l2-5', 'l2-6'], minutes: 60,
            plan: 'Warm-up (5 min): string flashcards. Teach (15 min): Lesson 2.5 (Numbers) — whole numbers, decimals, NaN and the Math helpers. Demo (5 min): roll a dice with Math.random(). Break (3 min). Teach (12 min): Lesson 2.6 (Booleans) — light switches that are only ever on or off. Practice (15 min): core practice for both lessons (Explorer/Challenger questions become homework). Wrap-up (5 min): "Name three things in a game that could be booleans."',
            demo: [
              'Math.round(4.5), Math.floor(4.9), Math.ceil(4.1) — predict, then run',
              'A dice roll: Math.floor(Math.random() * 6) + 1 — run it five times',
              'Light-switch booleans: isGameOver, hasKey, isRaining'
            ],
            exercises: {
              explorer: 'Lesson 2.5 and 2.6 practice: core questions in class, Explorer questions at home.',
              challenger: 'Lesson 2.5 and 2.6 practice: core questions in class, Challenger questions and both Challenges at home.'
            }
          },
          {
            n: 3, title: 'The Operators Toolkit', teach: ['l2-7'], minutes: 50,
            plan: 'Warm-up (5 min): true-or-false game. Teach (15 min): Lesson 2.7 (Operators) — =, +=, -=, ++, --, joining with + and the typeof operator. Demo (10 min): a score counter that goes up with += and ++. Practice (15 min): practice questions. Wrap-up (5 min): trace a five-line program on paper.',
            demo: [
              'Open the "Variables Party" example again: find +=, ++ and -- and say what each one does',
              'Score counter: score += 10, score++, lives-- — fill in a trace table on paper',
              'Show "5" + 5 versus 5 + 5 again'
            ],
            exercises: {
              explorer: 'Lesson 2.7 practice: core + Explorer questions. Fill in two trace tables.',
              challenger: 'Lesson 2.7 practice: core + Challenger questions and the Challenge. Write a program whose final value they must predict before running.'
            }
          }
        ],
        revision: {
          title: 'Week 4 revision: strings, numbers and booleans',
          activities: [
            'Flashcards for Lessons 2.4–2.7',
            'Redo wrong quiz questions',
            'Trace tables: write the value of every variable after each line',
            'Quick-fire predict-the-output using + with strings and numbers'
          ]
        },
        homework: {
          explorer: 'Store a pet\'s name and age, print a sentence that joins them, and print the age in "dog years" (age * 7).',
          challenger: 'Write a "name mixer": take two names and print a new one made from the first half of one and the second half of the other (use slice() and length).'
        },
        evaluate: 'Look for correct joining with spaces, knowing that Math.random() changes on every run, and confident use of +=. Quiz target: ≥70% on Lessons 2.4–2.7. Needs revision if "5" + 5 still surprises them, or = and += are mixed up.'
      },

      /* ============================ MONTH 2 ============================ */
      {
        week: 5, month: 2, title: 'Maths Machines', levels: [2],
        goals: [
          'Calculate with + − * /, remainder % and powers **, in the right order.',
          'Write helpful comments.',
          'Convert between text and numbers on purpose.',
          'Finish the Snack Shop Bill Calculator project.'
        ],
        sessions: [
          {
            n: 1, title: 'Arithmetic and Order', teach: ['l2-8'], minutes: 55,
            plan: 'Warm-up (5 min): trace-table recap. Teach (15 min): Lesson 2.8 (Arithmetic Operations) — the operators, remainder %, powers ** and the order of operations. Demo (10 min): the "Maths Magic" Playground example. Break (3 min). Practice (17 min): practice questions. Wrap-up (5 min): "What is 17 % 5, and when is that useful?" (2 — sharing sweets, odd or even).',
            demo: [
              'Run "Maths Magic" with different secret numbers — the answer is always 5. Why?',
              'Share 17 sweets between 5 friends with Math.floor() and %',
              '2 + 3 * 4 versus (2 + 3) * 4'
            ],
            exercises: {
              explorer: 'Lesson 2.8 practice: core + Explorer questions. Work out the sweet-sharing problem for three different numbers.',
              challenger: 'Lesson 2.8 practice: core + Challenger questions and the Challenge. Turn 500 seconds into minutes and seconds using Math.floor() and %.'
            }
          },
          {
            n: 2, title: 'Notes and Conversions', teach: ['l2-9', 'l2-10'], minutes: 60,
            plan: 'Warm-up (5 min): % quick-fire (is 14 even? check 14 % 2). Teach (10 min): Lesson 2.9 (Comments) — add comments to last week\'s homework. Teach (15 min): Lesson 2.10 (Type Conversion) — Number(), String() and why "5" + 5 gives "55". Break (3 min). Demo (7 min): convert values that arrive as text. Practice (15 min): core practice for both lessons. Wrap-up (5 min): "When might a number arrive as text?" (from a form or a text box).',
            demo: [
              'Comment out a line to switch it off without deleting it',
              'Number("12") + 3 versus "12" + 3',
              'Number("twelve") gives NaN — what does NaN mean?'
            ],
            exercises: {
              explorer: 'Lesson 2.9 and 2.10 practice: core + Explorer questions (finish at home if needed).',
              challenger: 'Lesson 2.9 and 2.10 practice: core + Challenger questions and both Challenges.'
            }
          },
          {
            n: 3, title: 'Project: Snack Shop Bill Calculator', teach: ['l2-p'], minutes: 60,
            plan: 'Introduce (5 min): read the mission briefing together. Plan (5 min): list the variables needed on paper before typing. Build (35 min, with a 3-minute break halfway): follow the project steps; the Explorer version first, then the full requirements. Test (8 min): change the quantities and re-run to check every requirement. Show and tell (7 min).',
            demo: [
              'Plan the variables on paper as a table: name, value, let or const',
              'Show how to test a program by changing one number at a time'
            ],
            exercises: {
              explorer: 'Snack Shop Bill Calculator: the Explorer milestone, then the core requirements.',
              challenger: 'Snack Shop Bill Calculator: all requirements plus at least two extensions (e.g. a discount or splitting the bill).'
            }
          }
        ],
        revision: {
          title: 'Level 2 review',
          activities: [
            'Flashcards for all of Level 2 — focus on the cards marked hard',
            'Redo every wrong quiz question from Level 2',
            'Predict-the-output marathon: ten quick lines mixing strings, numbers and conversions',
            'Explain-it-back: each student explains variables and data types to a family member'
          ]
        },
        homework: {
          explorer: 'Add comments to the Snack Shop project explaining each part. Change the menu prices and check the bill still adds up.',
          challenger: 'Add a "loyalty points" feature to the Snack Shop project (1 point for every 5 coins spent, using Math.floor()).'
        },
        evaluate: 'The project should meet all requirements with sensible variable names and comments. Quiz target: ≥70% across Level 2. Before Level 3, both students should be able to trace a six-line program with variables in their heads. If not, spend the weekend on trace tables and Level 2 flashcards before starting decisions.',
        milestone: 'Level 2 complete: Snack Shop Bill Calculator — award the Variable Master badge 🧱'
      },
      {
        week: 6, month: 2, title: 'Asking Questions', levels: [3],
        goals: [
          'Compare values with >, <, >=, <=, === and !==.',
          'Use if to run code only when something is true.',
          'Give programs a plan B with else.',
          'Choose between many options with else if.'
        ],
        sessions: [
          {
            n: 1, title: 'True or False Questions', teach: ['l3-1'], minutes: 50,
            plan: 'Warm-up (5 min): show off the Snack Shop projects. Teach (15 min): Lesson 3.1 (Comparison Operators) — questions with a true/false answer, and why = is not ===. Demo (10 min): comparisons in the console, predicting first. Practice (15 min): practice questions. Wrap-up (5 min): "What is the difference between = and ===?"',
            demo: [
              'console.log(10 > 7), console.log(5 === "5"), console.log(3 !== 4) — predict, then run',
              'Human comparisons: "Is Leo\'s shoe size > Mei\'s shoe size?" — true or false?',
              'Why we use === (strict) and not =='
            ],
            exercises: {
              explorer: 'Lesson 3.1 practice: core + Explorer questions. Write five comparisons about their family and predict each result.',
              challenger: 'Lesson 3.1 practice: core + Challenger questions and the Challenge. Compare strings: is "apple" < "banana"? Investigate and explain.'
            }
          },
          {
            n: 2, title: 'If This, Then That — or Else!', teach: ['l3-2', 'l3-3'], minutes: 60,
            plan: 'Warm-up (5 min): comparison quick-fire. Teach (15 min): Lesson 3.2 (if Statements) — "if it is raining, take an umbrella"; curly braces and indenting. Demo (5 min): change a variable to make the if run or not. Break (3 min). Teach (12 min): Lesson 3.3 (else Statements) — plan B. Practice (15 min): core practice for both lessons; the rest becomes homework. Wrap-up (5 min): draw an if/else as a flowchart.',
            demo: [
              'Flowchart on paper: "Is it raining?" yes → umbrella, no → sunglasses',
              'Change temperature and re-run to see the other branch',
              'Leave out a curly brace and read the error'
            ],
            exercises: {
              explorer: 'Lesson 3.2 and 3.3 practice: core questions in class, Explorer questions at home.',
              challenger: 'Lesson 3.2 and 3.3 practice: core questions in class, Challenger questions and both Challenges at home.'
            }
          },
          {
            n: 3, title: 'Many Choices', teach: ['l3-4'], minutes: 55,
            plan: 'Warm-up (5 min): flowchart recap. Teach (15 min): Lesson 3.4 (else if Chains) — checked from top to bottom; the first true one wins. Demo (10 min): the "Ticket Price Decider" Playground example. Break (3 min). Practice (17 min): practice questions. Wrap-up (5 min): "Why does the order of an else if chain matter?"',
            demo: [
              'Open "Ticket Price Decider" and try ages 2, 10, 30 and 70',
              'Grade calculator with the checks in the wrong order (>= 50 before >= 90) — what goes wrong?',
              'Draw the else if chain as a staircase'
            ],
            exercises: {
              explorer: 'Lesson 3.4 practice: core + Explorer questions. Add one more price band to "Ticket Price Decider".',
              challenger: 'Lesson 3.4 practice: core + Challenger questions and the Challenge. Write a grade calculator with five bands and test the edge values.'
            }
          }
        ],
        revision: {
          title: 'Week 6 revision: comparisons and if/else',
          activities: [
            'Flashcards for Lessons 3.1–3.4',
            'Redo wrong quiz questions',
            '"Human if" game: "if you are wearing blue, stand up, else clap"',
            'Predict which branch runs for five different values'
          ]
        },
        homework: {
          explorer: 'Write a "What should I wear?" program: if the temperature is above 20, print "T-shirt", else print "Jumper". Test it with three temperatures.',
          challenger: 'Write a grade calculator with at least five bands using else if, and test the edge values (exactly 50, 70 and 90).'
        },
        evaluate: 'Look for === rather than =, matching curly braces, and choosing test values that reach every branch. Quiz target: ≥70% on Lessons 3.1–3.4. Needs revision if a student writes if (x = 5) or cannot predict which branch will run.'
      },
      {
        week: 7, month: 2, title: 'Clever Choices', levels: [3],
        goals: [
          'Combine conditions with && (and), || (or) and ! (not).',
          'Write decisions inside decisions and keep them tidy.',
          'Use switch to pick from a menu of exact matches.'
        ],
        sessions: [
          {
            n: 1, title: 'And, Or, Not', teach: ['l3-5'], minutes: 55,
            plan: 'Warm-up (5 min): else-if staircase recap. Teach (15 min): Lesson 3.5 (Logical Operators) — && needs both, || needs at least one, ! flips true and false. Demo (10 min): theme-park style rules. Break (3 min). Practice (17 min): practice questions. Wrap-up (5 min): truth-table mini quiz.',
            demo: [
              'Stand-up game: "Stand up if you are 12 or older AND like football" — then try OR',
              'Build truth tables for && and || on paper',
              'In "Ticket Price Decider", the member discount uses && — change hasMemberCard and isWeekend'
            ],
            exercises: {
              explorer: 'Lesson 3.5 practice: core + Explorer questions. Fill in the && and || truth tables.',
              challenger: 'Lesson 3.5 practice: core + Challenger questions and the Challenge. Write one condition that uses &&, || and ! together, and explain it.'
            }
          },
          {
            n: 2, title: 'Decisions Inside Decisions', teach: ['l3-6'], minutes: 50,
            plan: 'Warm-up (5 min): truth-table flashcards. Teach (15 min): Lesson 3.6 (Nested Conditions) — doors inside doors; indenting shows the nesting. Demo (10 min): rewrite a nested if using && and compare. Practice (15 min): practice questions. Wrap-up (5 min): "When is nesting clearer, and when is && clearer?"',
            demo: [
              'A "secret door": if you have the key, then if you know the password…',
              'Colour each level of nesting with a different highlighter on a printout',
              'Tidy a deeply nested if into a flat else if chain'
            ],
            exercises: {
              explorer: 'Lesson 3.6 practice: core + Explorer questions.',
              challenger: 'Lesson 3.6 practice: core + Challenger questions and the Challenge. Rewrite one nested program without nesting.'
            }
          },
          {
            n: 3, title: 'The switch Menu', teach: ['l3-7'], minutes: 50,
            plan: 'Warm-up (5 min): trace a nested if. Teach (15 min): Lesson 3.7 (switch Statements) — a menu of exact matches with break and default. Demo (10 min): the "Traffic Light Switch" Playground example. Practice (15 min): practice questions. Wrap-up (5 min): "What happens if you forget break?"',
            demo: [
              'Open "Traffic Light Switch" and try every colour, then a silly one like "purple"',
              'Delete one break and watch the code fall through to the next case',
              'Rewrite a small switch as an else if chain and compare'
            ],
            exercises: {
              explorer: 'Lesson 3.7 practice: core + Explorer questions. Add a "flashing amber" case to "Traffic Light Switch".',
              challenger: 'Lesson 3.7 practice: core + Challenger questions and the Challenge. Make a switch where two cases share the same code on purpose.'
            }
          }
        ],
        revision: {
          title: 'Week 7 revision: logic and switch',
          activities: [
            'Flashcards for Lessons 3.5–3.7',
            'Redo wrong quiz questions',
            'Truth-table bingo for &&, || and !',
            'Bug hunt: a switch missing a break, and an if using = instead of ==='
          ]
        },
        homework: {
          explorer: 'Write a "day of the week" switch that prints an activity for each day, with a default for spelling mistakes.',
          challenger: 'Write a "Can I go to the cinema?" checker using && and || (age, has a ticket, with an adult) and test at least six combinations.'
        },
        evaluate: 'Look for correct use of && and ||, tidy indenting in nested code, and break in every switch case. Quiz target: ≥70% on Lessons 3.5–3.7. Needs revision if && and || are swapped, or if they write age > 12 && < 18 (each side needs its own full comparison).'
      },
      {
        week: 8, month: 2, title: 'Decisions in the Real World', levels: [3, 4],
        goals: [
          'Understand truthy and falsy values and plan full decision programs.',
          'Finish the Theme Park Ride Checker project.',
          'Explain why loops are useful and write a first for loop.'
        ],
        sessions: [
          {
            n: 1, title: 'Real-Life Decision Programs', teach: ['l3-8'], minutes: 55,
            plan: 'Warm-up (5 min): switch quick-fire. Teach (15 min): Lesson 3.8 (Real-Life Decision Programs) — truthy and falsy values, and planning on paper before typing. Demo (10 min): plan and build a small program together. Break (3 min). Practice (17 min): practice questions. Wrap-up (5 min): list the falsy values from memory.',
            demo: [
              'if ("") versus if ("hello") — which one runs?',
              'Plan a "smart doorbell" as a flowchart first, then code it',
              'Take a messy program and tidy it together'
            ],
            exercises: {
              explorer: 'Lesson 3.8 practice: core + Explorer questions. Sort values into truthy and falsy piles.',
              challenger: 'Lesson 3.8 practice: core + Challenger questions and the Challenge.'
            }
          },
          {
            n: 2, title: 'Project: Theme Park Ride Checker', teach: ['l3-p'], minutes: 60,
            plan: 'Introduce (5 min): read the mission briefing and requirements. Plan (8 min): draw the decision flowchart for one ride on paper. Build (32 min, with a 3-minute break): follow the project steps — Explorer milestone first, then the full requirements. Test (8 min): try riders of different heights and ages to reach every branch. Show and tell (7 min).',
            demo: [
              'Model a test table: rider details in, expected message out',
              'Show how one wrong > or >= changes who can ride'
            ],
            exercises: {
              explorer: 'Theme Park Ride Checker: the Explorer milestone, then the core requirements.',
              challenger: 'Theme Park Ride Checker: all requirements plus at least two extensions (e.g. fast-pass rules or a VIP discount).'
            }
          },
          {
            n: 3, title: 'Loops: The Repeat Superpower', teach: ['l4-1', 'l4-2'], minutes: 60,
            plan: 'Warm-up (5 min): "Write console.log("Hello") 100 times… or is there a better way?" Teach (12 min): Lesson 4.1 (What Are Loops?) — do 10 star jumps while counting out loud: the count is a variable. Break (3 min). Teach (15 min): Lesson 4.2 (for Loops) — start, check, step. Demo (10 min): the "Rocket Countdown" Playground example. Practice (10 min): core practice for Lesson 4.2, with the rest finished at home. Wrap-up (5 min): label the three parts of a for loop.',
            demo: [
              'Unplugged loop: star jumps while counting — what are the start, the check and the step?',
              'Open "Rocket Countdown" and change it to count down from 20',
              'Count up in 2s and in 5s by changing the step'
            ],
            exercises: {
              explorer: 'Lesson 4.1 practice: core + Explorer questions. Lesson 4.2 core practice: print 1 to 10.',
              challenger: 'Lesson 4.1 and 4.2 practice: core + Challenger questions. Print every even number from 2 to 50.'
            }
          }
        ],
        revision: {
          title: 'Level 3 review and first loops',
          activities: [
            'Flashcards for all of Level 3 plus Lessons 4.1 and 4.2',
            'Redo wrong quiz questions from Level 3',
            'Flowchart challenge: draw a decision program, then code it',
            'Loop trace: write the value of i on each turn of for (let i = 1; i <= 5; i++)'
          ]
        },
        homework: {
          explorer: 'Finish the Lesson 4.2 practice. Write a loop that prints "Hip hip hooray!" three times.',
          challenger: 'Finish the Lesson 4.2 practice and Challenge. Write a loop that adds up 1 + 2 + … + 100 and prints the total (5050).'
        },
        evaluate: 'The ride checker should meet its requirements and students should explain truthy/falsy with an example. Quiz target: ≥70% across Level 3. For loops: can they label the start, check and step? If Level 3 scores are low, spend the weekend on decisions before going further with loops.',
        milestone: 'Level 3 complete: Theme Park Ride Checker — award the Decision Maker badge 🔀'
      },

      /* ============================ MONTH 3 ============================ */
      {
        week: 9, month: 3, title: 'Round and Round', levels: [4],
        goals: [
          'Use while and do...while loops and pick the right loop for the job.',
          'Leave a loop early with break and skip a turn with continue.',
          'Use nested loops to make grids and patterns.'
        ],
        sessions: [
          {
            n: 1, title: 'While Loops', teach: ['l4-3', 'l4-4'], minutes: 60,
            plan: 'Warm-up (5 min): trace a for loop. Teach (15 min): Lesson 4.3 (while Loops) — "keep going while…", and the danger of loops that never end. Demo (5 min): the fuel loop in "Rocket Countdown". Break (3 min). Teach (12 min): Lesson 4.4 (do...while Loops) — always runs at least once. Practice (15 min): core practice for both lessons. Wrap-up (5 min): "When would you choose while instead of for?"',
            demo: [
              'The fuel-burning while loop in "Rocket Countdown" — change the fuel and the burn rate',
              'What an endless loop looks like (forget to change fuel) and how to stop it by refreshing the page',
              'Roll a dice with a while loop until a 6 appears'
            ],
            exercises: {
              explorer: 'Lesson 4.3 and 4.4 practice: core questions in class, Explorer questions at home.',
              challenger: 'Lesson 4.3 and 4.4 practice: core questions in class, Challenger questions and both Challenges at home.'
            }
          },
          {
            n: 2, title: 'Break and Continue', teach: ['l4-5', 'l4-6'], minutes: 55,
            plan: 'Warm-up (5 min): "while or for?" quiz. Teach (12 min): Lesson 4.5 (break) — leave the loop early. Teach (12 min): Lesson 4.6 (continue) — skip this turn and carry on. Break (3 min). Demo (8 min): search for a number, and skip numbers you do not want. Practice (15 min): core practice for both lessons.',
            demo: [
              'Search 1–100 for the first number divisible by both 7 and 9 — break when it is found',
              'Print 1–20 but skip the multiples of 3 with continue',
              'Unplugged: count to 20 but clap instead of saying any number with a 3 in it'
            ],
            exercises: {
              explorer: 'Lesson 4.5 and 4.6 practice: core + Explorer questions (finish at home).',
              challenger: 'Lesson 4.5 and 4.6 practice: core + Challenger questions and both Challenges.'
            }
          },
          {
            n: 3, title: 'Loops Inside Loops', teach: ['l4-7'], minutes: 55,
            plan: 'Warm-up (5 min): break/continue predict-the-output. Teach (15 min): Lesson 4.7 (Nested Loops) — like a clock: the minute hand goes all the way round for every single hour. Demo (10 min): the "Star Pyramid" Playground example. Break (3 min). Practice (17 min): practice questions. Wrap-up (5 min): "How many times does the inner loop run in total?"',
            demo: [
              'Open "Star Pyramid": change the height and swap the star for an emoji',
              'Trace a 3 × 3 grid of row and column numbers in a table',
              'Draw a pattern on squared paper first, then code it'
            ],
            exercises: {
              explorer: 'Lesson 4.7 practice: core + Explorer questions. Make a 5 × 5 square of stars.',
              challenger: 'Lesson 4.7 practice: core + Challenger questions and the Challenge. Make an upside-down pyramid.'
            }
          }
        ],
        revision: {
          title: 'Week 9 revision: all the loop types',
          activities: [
            'Flashcards for Lessons 4.3–4.7',
            'Redo wrong quiz questions',
            '"Which loop?" sorting game: read a job card and pick for, while or do...while',
            'Trace tables for one nested loop'
          ]
        },
        homework: {
          explorer: 'Write a loop that counts down from 10 to 1 and prints "Blast off!" — then change it to count down in 2s.',
          challenger: 'Use nested loops to print a 1–5 multiplication grid, one row per line.'
        },
        evaluate: 'Look for loops that always end (the variable in the check changes each turn), correct placement of break and continue, and confident tracing of a nested loop. Quiz target: ≥70% on Lessons 4.3–4.7. Needs revision if off-by-one mistakes (< versus <=) keep appearing — practise with trace tables.'
      },
      {
        week: 10, month: 3, title: 'Loop Masters', levels: [4, 5],
        goals: [
          'Solve classic puzzles with loops (FizzBuzz, totals, patterns).',
          'Finish the Times Table Trainer project.',
          'Explain what a function is, using the idea of a machine.'
        ],
        sessions: [
          {
            n: 1, title: 'Loop Challenges', teach: ['l4-8'], minutes: 55,
            plan: 'Warm-up (5 min): nested-loop trace. Teach (10 min): Lesson 4.8 (Loop Challenges) — a plan for any puzzle: what repeats, when does it stop, what changes each time? Demo (10 min): the "Fizz Buzz" and "Times Table" Playground examples. Break (3 min). Practice (22 min): work through the challenge puzzles — pairs can help each other, but each student types their own code. Wrap-up (5 min): share the trickiest bug of the day.',
            demo: [
              'Play FizzBuzz out loud first, then open the "Fizz Buzz" Playground example',
              'Open "Times Table" and change it to the 7 times table, then up to 20',
              'Model the "what repeats / when does it stop / what changes" plan on paper'
            ],
            exercises: {
              explorer: 'Lesson 4.8 practice: core + Explorer questions. Change "Fizz Buzz" to use 2 and 7.',
              challenger: 'Lesson 4.8 practice: core + Challenger questions and the Challenge. Find all the numbers from 1 to 100 that are divisible by both 3 and 4.'
            }
          },
          {
            n: 2, title: 'Project: Times Table Trainer', teach: ['l4-p'], minutes: 60,
            plan: 'Introduce (5 min): read the mission briefing. Plan (5 min): which loops are needed, and which are nested? Build (35 min, with a 3-minute break): follow the steps — Explorer milestone first. Test (8 min): try different tables and edge cases. Show and tell (7 min).',
            demo: [
              'Show how to build one row first, then wrap it in a second loop',
              'Use console.log inside a loop to spy on the counter while debugging'
            ],
            exercises: {
              explorer: 'Times Table Trainer: the Explorer milestone, then the core requirements.',
              challenger: 'Times Table Trainer: all requirements plus at least two extensions.'
            }
          },
          {
            n: 3, title: 'Meet Functions', teach: ['l5-1'], minutes: 45,
            plan: 'Warm-up (5 min): celebrate the Times Table Trainers. Teach (15 min): Lesson 5.1 (What Are Functions?) — a function is a named machine: you build it once and use it again and again. Point out the functions they already use: console.log(), Math.round(). Demo (8 min): the "Function Greeter" Playground example (just run it and look). Practice (12 min): practice questions. Wrap-up (5 min): "Name a machine at home that takes something in and gives something back."',
            demo: [
              'Unplugged: a "toaster machine" — bread goes in, toast comes out; you do not need to know how it works inside',
              'Open the "Function Greeter" Playground example and spot each function name',
              'Spot the functions we already use: console.log(), Math.random(), toUpperCase()'
            ],
            exercises: {
              explorer: 'Lesson 5.1 practice: core + Explorer questions. Draw three "machines" with an input and an output.',
              challenger: 'Lesson 5.1 practice: core + Challenger questions and the Challenge.'
            }
          }
        ],
        revision: {
          title: 'Level 4 review',
          activities: [
            'Flashcards for all of Level 4 and Lesson 5.1',
            'Redo every wrong quiz question from Level 4',
            'Predict-the-output: three loops with break, continue and nesting',
            'Speed round: write a loop that prints 10, 20, 30 … 100 in under two minutes'
          ]
        },
        homework: {
          explorer: 'Add a new times table to the Times Table Trainer. Play "spot the function" in any code they have written.',
          challenger: 'Add a "quiz mode" extension to the Times Table Trainer, or print a 12 × 12 grid with neat spacing.'
        },
        evaluate: 'The Times Table Trainer should meet its requirements and the student should explain each loop in it. Quiz target: ≥70% across Level 4. Ready for functions if they can write a counting loop from scratch without looking. If not, use the weekend for two short loop exercises before Week 11.',
        milestone: 'Level 4 complete: Times Table Trainer — award the Loop Champion badge 🔁'
      },
      {
        week: 11, month: 3, title: 'Build Your Own Machines', levels: [5],
        goals: [
          'Write function declarations and call them as many times as needed.',
          'Give functions inputs with parameters, and pass in arguments.',
          'Get answers back out of functions with return.'
        ],
        sessions: [
          {
            n: 1, title: 'Create and Call', teach: ['l5-2', 'l5-3'], minutes: 60,
            plan: 'Warm-up (5 min): "machine" flashcards. Teach (15 min): Lesson 5.2 (Creating Functions) — the function keyword, the name, brackets and the body. Demo (5 min): write a function and run the program — nothing happens! Break (3 min). Teach (12 min): Lesson 5.3 (Calling Functions) — the brackets make it run, as many times as you like. Practice (15 min): core practice for both lessons. Wrap-up (5 min): "What is the difference between creating and calling a function?"',
            demo: [
              'Write function cheer() and run without calling it — then add cheer(); cheer(); cheer();',
              'In the "Function Greeter" example, find where wave() is created and where it is called',
              'Calling before creating: show that function declarations still work (they are "hoisted")'
            ],
            exercises: {
              explorer: 'Lesson 5.2 and 5.3 practice: core questions in class, Explorer questions at home.',
              challenger: 'Lesson 5.2 and 5.3 practice: core questions in class, Challenger questions and both Challenges at home.'
            }
          },
          {
            n: 2, title: 'Inputs: Parameters and Arguments', teach: ['l5-4', 'l5-5'], minutes: 60,
            plan: 'Warm-up (5 min): call-the-function quick-fire. Teach (15 min): Lesson 5.4 (Parameters) — input slots in the brackets. Demo (5 min): greet(name) in "Function Greeter". Break (3 min). Teach (12 min): Lesson 5.5 (Arguments) — the real values you pass in; the order matters. Practice (15 min): core practice for both lessons. Wrap-up (5 min): "In greet("Priya"), what is the parameter and what is the argument?"',
            demo: [
              'Call greet() with each student\'s name, then with no name at all (undefined)',
              'sayHello("Amir", "French") versus sayHello("French", "Amir") — why does order matter?',
              'Unplugged: a "sandwich machine" with two slots — filling and bread'
            ],
            exercises: {
              explorer: 'Lesson 5.4 and 5.5 practice: core + Explorer questions (finish at home).',
              challenger: 'Lesson 5.4 and 5.5 practice: core + Challenger questions and both Challenges.'
            }
          },
          {
            n: 3, title: 'Getting Answers Back', teach: ['l5-6'], minutes: 55,
            plan: 'Warm-up (5 min): parameter/argument quiz. Teach (15 min): Lesson 5.6 (Return Values) — return hands an answer back so you can store it or use it; return also ends the function. Demo (10 min): the "Unit Converter" Playground example. Break (3 min). Practice (17 min): practice questions. Wrap-up (5 min): "What is the difference between return and console.log?"',
            demo: [
              'Open "Unit Converter": store a returned value in a variable, then use it in a sentence',
              'Compare a function that prints with one that returns — which one can you use in a sum?',
              'Code after return never runs — show it'
            ],
            exercises: {
              explorer: 'Lesson 5.6 practice: core + Explorer questions. Add a "days to hours" function to "Unit Converter".',
              challenger: 'Lesson 5.6 practice: core + Challenger questions and the Challenge. Write a function that returns the bigger of two numbers.'
            }
          }
        ],
        revision: {
          title: 'Week 11 revision: making and using functions',
          activities: [
            'Flashcards for Lessons 5.2–5.6',
            'Redo wrong quiz questions',
            'Label a function on paper: name, parameter, body, return, call, argument',
            'Predict-the-output: three functions, one that returns and two that print'
          ]
        },
        homework: {
          explorer: 'Write a function makeSandwich(filling) that prints "Here is your … sandwich!" and call it three times.',
          challenger: 'Write a function area(width, height) that returns the area, and use it to add up the areas of three rooms.'
        },
        evaluate: 'Look for functions that are called (not just created), arguments in the right order, and return used when an answer is needed later. Quiz target: ≥70% on Lessons 5.2–5.6. Needs revision if a student mixes up print and return, or forgets the brackets when calling.'
      },
      {
        week: 12, month: 3, title: 'Smarter Functions', levels: [5],
        goals: [
          'Write arrow functions and convert between the two styles.',
          'Explain scope: where variables live and who can see them.',
          'Break problems into small helper functions.'
        ],
        sessions: [
          {
            n: 1, title: 'Arrow Functions', teach: ['l5-7'], minutes: 50,
            plan: 'Warm-up (5 min): return-or-print quiz. Teach (15 min): Lesson 5.7 (Arrow Functions) — the same machine with a shorter shape. Demo (10 min): convert three functions to arrow functions step by step. Practice (15 min): practice questions. Wrap-up (5 min): write the same function both ways on a mini whiteboard.',
            demo: [
              'Convert function double(n) { return n * 2; } into const double = (n) => n * 2; one step at a time',
              'Find the arrow function kmToMiles in the "Unit Converter" Playground example',
              'Show that an arrow function with curly braces needs return'
            ],
            exercises: {
              explorer: 'Lesson 5.7 practice: core + Explorer questions. Convert two of their own functions into arrow functions.',
              challenger: 'Lesson 5.7 practice: core + Challenger questions and the Challenge.'
            }
          },
          {
            n: 2, title: 'Scope: Who Can See What?', teach: ['l5-8'], minutes: 55,
            plan: 'Warm-up (5 min): arrow-function flashcards. Teach (15 min): Lesson 5.8 (Scope) — nested boxes: a function can look outside its walls, but nobody can see inside. Demo (10 min): read the "is not defined" error together. Break (3 min). Practice (17 min): practice questions. Wrap-up (5 min): "Why is it good that variables inside a function stay private?"',
            demo: [
              'Draw scope as boxes inside boxes (the global box, the function box, the if box)',
              'Create a variable inside a function and try to print it outside — read the error',
              'Two functions with their own variable called count — they never clash'
            ],
            exercises: {
              explorer: 'Lesson 5.8 practice: core + Explorer questions. Colour each scope box on a printout.',
              challenger: 'Lesson 5.8 practice: core + Challenger questions and the Challenge. Predict the output of a program with the same name used in two scopes.'
            }
          },
          {
            n: 3, title: 'Function Challenges', teach: ['l5-9'], minutes: 55,
            plan: 'Warm-up (5 min): scope boxes quiz. Teach (10 min): Lesson 5.9 (Function Challenges) — split a big problem into small helper functions, each with one job. Demo (10 min): the "Dice Roller" Playground example (rollDie and describeRoll). Break (3 min). Practice (22 min): the challenge puzzles. Wrap-up (5 min): show one helper function you are proud of.',
            demo: [
              'Open "Dice Roller": change the sides to 20 and the number of rolls to 10',
              'Plan a problem as a list of helper functions before coding',
              'Test each helper on its own with console.log before joining them together'
            ],
            exercises: {
              explorer: 'Lesson 5.9 practice: core + Explorer questions.',
              challenger: 'Lesson 5.9 practice: core + Challenger questions and the Challenge.'
            }
          }
        ],
        revision: {
          title: 'Week 12 revision: arrow functions and scope',
          activities: [
            'Flashcards for Lessons 5.7–5.9',
            'Redo wrong quiz questions',
            'Two-way translation: turn declarations into arrow functions and back again',
            'Scope detective: circle where each variable can be seen'
          ]
        },
        homework: {
          explorer: 'Add a new helper function to the "Dice Roller" (for example isDouble(a, b)) and use it.',
          challenger: 'Write a mini toolkit of three arrow functions (isEven, square, average of three numbers) and test each one.'
        },
        evaluate: 'Look for correct arrow function syntax, understanding that function variables are private, and sensible helper functions with one job each. Quiz target: ≥70% on Lessons 5.7–5.9. Needs revision if "is not defined" errors still confuse them — redo the scope boxes activity.'
      },
      {
        week: 13, month: 3, title: 'Halfway Heroes', levels: [5, 6],
        goals: [
          'Finish the Game Score Toolkit project.',
          'Store many values in one array.',
          'Read and change array items using index numbers that start at 0.'
        ],
        sessions: [
          {
            n: 1, title: 'Project: Game Score Toolkit', teach: ['l5-p'], minutes: 60,
            plan: 'Introduce (5 min): read the mission briefing — they are building the engine behind a game scoreboard. Plan (5 min): list the functions needed and what each one takes in and returns. Build (35 min, with a 3-minute break): build and test one function at a time. Test (8 min): run every function with several inputs. Show and tell (7 min).',
            demo: [
              'Model "build one function, test it, then move on"',
              'Show how a returned value from one function can be passed into another'
            ],
            exercises: {
              explorer: 'Game Score Toolkit: the Explorer milestone, then the core requirements.',
              challenger: 'Game Score Toolkit: all requirements plus at least two extensions.'
            }
          },
          {
            n: 2, title: 'Lists in One Box', teach: ['l6-1', 'l6-2'], minutes: 55,
            plan: 'Warm-up (5 min): "How would you store 30 football scores? 30 variables?" Teach (12 min): Lesson 6.1 (What Are Arrays?) — one box with numbered sections, like an egg box. Teach (13 min): Lesson 6.2 (Creating Arrays) — square brackets and commas. Break (3 min). Demo (7 min): make arrays of strings, numbers and booleans. Practice (12 min): core practice for both lessons. Wrap-up (3 min): "What goes between the items in an array?"',
            demo: [
              'An egg box or pill organiser with numbered sections as a real-life array',
              'Make const snacks = ["crisps", "apple", "popcorn"]; and console.log it',
              'Show an empty array [] and an array that mixes types'
            ],
            exercises: {
              explorer: 'Lesson 6.1 and 6.2 practice: core + Explorer questions. Make an array of their five favourite foods.',
              challenger: 'Lesson 6.1 and 6.2 practice: core + Challenger questions and both Challenges.'
            }
          },
          {
            n: 3, title: 'Index Numbers', teach: ['l6-3', 'l6-4'], minutes: 55,
            plan: 'Warm-up (5 min): build an array from memory. Teach (15 min): Lesson 6.3 (Accessing Array Elements) — index numbers start at 0. Break (3 min). Teach (10 min): Lesson 6.4 (Changing Elements) — swap an item with snacks[1] = "banana". Demo (7 min): human array. Practice (12 min): core practice for both lessons. Wrap-up (3 min): "What is the index of the 5th item?" (4).',
            demo: [
              'Human array: students stand in a line holding cards numbered 0, 1, 2 — "snacks[2], step forward!"',
              'Read snacks[0], snacks[2] and snacks[10] (undefined) — predict first',
              'Change one item and print the whole array again'
            ],
            exercises: {
              explorer: 'Lesson 6.3 and 6.4 practice: core + Explorer questions (finish at home).',
              challenger: 'Lesson 6.3 and 6.4 practice: core + Challenger questions and both Challenges.'
            }
          }
        ],
        revision: {
          title: 'Halfway review: Levels 1–5 and first arrays',
          activities: [
            'Mixed flashcards from every level so far (the app\'s spaced repetition will pick the ones due)',
            'Redo wrong quiz questions from Level 5',
            '"Explain it like a teacher": each student explains one big idea (variables, if, loops or functions) in two minutes',
            'Index game: call out an index and they say the item from a printed array'
          ]
        },
        homework: {
          explorer: 'Make an array of their family members\' names and print the first and the last one.',
          challenger: 'Make an array of five scores, change the lowest one to 100, and print the array before and after.'
        },
        evaluate: 'Halfway check: look back at the Level 1 projects and celebrate how far they have come. The Game Score Toolkit should meet its requirements. Quiz target: ≥70% across Level 5 and Lessons 6.1–6.4. Needs revision if index 0 keeps tripping them up — repeat the human array game.',
        milestone: 'Level 5 complete: Game Score Toolkit — award the Function Expert badge 🧩. Halfway through the course: celebrate (certificate, treat or a trip)!'
      },

      /* ============================ MONTH 4 ============================ */
      {
        week: 14, month: 4, title: 'Lists That Grow', levels: [6],
        goals: [
          'Count items with length and find the last item.',
          'Add and remove items at the end (push/pop) and the start (shift/unshift).',
          'Visit every item with for and for...of loops.',
          'Use handy array methods: includes, indexOf, join, slice, reverse, concat and forEach.'
        ],
        sessions: [
          {
            n: 1, title: 'Length, push() and pop()', teach: ['l6-5', 'l6-6'], minutes: 60,
            plan: 'Warm-up (5 min): index quick-fire. Teach (12 min): Lesson 6.5 (Array Length) — counting items, and why the last index is length - 1. Teach (13 min): Lesson 6.6 (push() and pop()) — a stack of plates: add to the top, take from the top. Break (3 min). Demo (10 min): the "High-Score List" Playground example. Practice (12 min): core practice for both lessons. Wrap-up (5 min): "What does pop() give back?"',
            demo: [
              'A stack of books or plates: push one on, pop one off',
              'Open "High-Score List": push a new score and player, then pop the last one off',
              'Find the last item with scores[scores.length - 1] — and show why scores[scores.length] is undefined'
            ],
            exercises: {
              explorer: 'Lesson 6.5 and 6.6 practice: core + Explorer questions (finish at home).',
              challenger: 'Lesson 6.5 and 6.6 practice: core + Challenger questions and both Challenges.'
            }
          },
          {
            n: 2, title: 'The Front of the Queue and Looping', teach: ['l6-7', 'l6-8'], minutes: 60,
            plan: 'Warm-up (5 min): push/pop predict-the-output. Teach (12 min): Lesson 6.7 (shift() and unshift()) — a queue at the tuck shop: people leave from the front. Break (3 min). Teach (15 min): Lesson 6.8 (Looping Through Arrays) — for with an index, and the simpler for...of. Demo (8 min): the "Class Register" Playground example. Practice (12 min): core practice for both lessons. Wrap-up (5 min): "When do you need the index, and when is for...of enough?"',
            demo: [
              'Act out a queue: unshift() lets someone push in at the front, shift() serves the first person',
              'Open "Class Register": change who is absent and add a new pupil',
              'Loop through the same array with for and with for...of and compare'
            ],
            exercises: {
              explorer: 'Lesson 6.7 and 6.8 practice: core + Explorer questions (finish at home).',
              challenger: 'Lesson 6.7 and 6.8 practice: core + Challenger questions and both Challenges.'
            }
          },
          {
            n: 3, title: 'The Array Toolbox', teach: ['l6-9'], minutes: 55,
            plan: 'Warm-up (5 min): loop-through-an-array speed round. Teach (15 min): Lesson 6.9 (Basic Array Methods) — includes, indexOf, join, slice, reverse, concat and forEach. Demo (10 min): try each method on one shared array. Break (3 min). Practice (17 min): practice questions. Wrap-up (5 min): "Which method would you use to check if a name is on a guest list?" (includes).',
            demo: [
              'One array, seven tools: try each method in turn and predict the result first',
              'join(", ") to turn a list into a neat sentence',
              'slice() copies part of an array without changing the original'
            ],
            exercises: {
              explorer: 'Lesson 6.9 practice: core + Explorer questions. Make a "tool card" for each method with one example.',
              challenger: 'Lesson 6.9 practice: core + Challenger questions and the Challenge.'
            }
          }
        ],
        revision: {
          title: 'Week 14 revision: growing and shrinking lists',
          activities: [
            'Flashcards for Lessons 6.5–6.9',
            'Redo wrong quiz questions',
            'Plates and queues: act out push, pop, shift and unshift with real objects',
            'Predict-the-output: an array changed by four methods in a row'
          ]
        },
        homework: {
          explorer: 'Make a shopping list array, add two items with push(), remove one with pop(), and print it with join(", ").',
          challenger: 'Write a function that takes an array of numbers and returns the biggest one, without using any built-in maximum helper.'
        },
        evaluate: 'Look for confident use of push/pop/shift/unshift, loops that stop at the right place (i < length), and choosing the right method for the job. Quiz target: ≥70% on Lessons 6.5–6.9. Needs revision if they loop with i <= length (one too many) or mix up shift and unshift.'
      },
      {
        week: 15, month: 4, title: 'Playlists and Objects', levels: [6, 7],
        goals: [
          'Finish the Playlist Manager project.',
          'Describe one thing with an object made of properties.',
          'Store any kind of value in a property, and read it with dot or bracket notation.'
        ],
        sessions: [
          {
            n: 1, title: 'Project: Playlist Manager', teach: ['l6-p'], minutes: 60,
            plan: 'Introduce (5 min): read the mission briefing — they are managing a real playlist. Plan (5 min): which array methods will each feature need? Build (35 min, with a 3-minute break): Explorer milestone first, then the full requirements. Test (8 min): add, remove and shuffle songs, then check the list each time. Show and tell (7 min).',
            demo: [
              'Ask each student to bring three favourite song titles to use as data',
              'Model printing the playlist after every change to check it'
            ],
            exercises: {
              explorer: 'Playlist Manager: the Explorer milestone, then the core requirements.',
              challenger: 'Playlist Manager: all requirements plus at least two extensions.'
            }
          },
          {
            n: 2, title: 'Meet Objects', teach: ['l7-1', 'l7-2'], minutes: 55,
            plan: 'Warm-up (5 min): "How would you store a pet\'s name, age and favourite food? Three variables? An array?" Teach (13 min): Lesson 7.1 (Understanding Objects) — an ID card that groups facts about one thing. Break (3 min). Teach (12 min): Lesson 7.2 (Properties) — each fact has a name (key) and a value. Demo (8 min): build an object about a student. Practice (11 min): core practice for both lessons. Wrap-up (3 min): "What is the difference between an array and an object?"',
            demo: [
              'A real ID card, library card or trading card — every fact has a label',
              'Build const me = { name: "…", age: 12, likesPizza: true }; and console.log it',
              'Array versus object: a list of things versus the facts about one thing'
            ],
            exercises: {
              explorer: 'Lesson 7.1 and 7.2 practice: core + Explorer questions (finish at home).',
              challenger: 'Lesson 7.1 and 7.2 practice: core + Challenger questions and both Challenges.'
            }
          },
          {
            n: 3, title: 'Values and Getting Them Out', teach: ['l7-3', 'l7-4'], minutes: 55,
            plan: 'Warm-up (5 min): build an object from memory. Teach (12 min): Lesson 7.3 (Values) — values can be strings, numbers, booleans and even arrays. Teach (13 min): Lesson 7.4 (Accessing Object Properties) — dot notation and bracket notation. Break (3 min). Demo (7 min): read properties both ways. Practice (12 min): core practice for both lessons. Wrap-up (3 min): "When must you use brackets instead of a dot?"',
            demo: [
              'Give the student object a hobbies array and print hobbies[0]',
              'pet.name versus pet["name"] — same answer',
              'Bracket notation with a variable: const key = "age"; console.log(pet[key]);'
            ],
            exercises: {
              explorer: 'Lesson 7.3 and 7.4 practice: core + Explorer questions (finish at home).',
              challenger: 'Lesson 7.3 and 7.4 practice: core + Challenger questions and both Challenges.'
            }
          }
        ],
        revision: {
          title: 'Level 6 review and first objects',
          activities: [
            'Flashcards for all of Level 6 and Lessons 7.1–7.4',
            'Redo wrong quiz questions from Level 6',
            '"Array or object?" sorting game: a class list, a football player, a shopping list, a pet',
            'Predict-the-output with dot and bracket notation'
          ]
        },
        homework: {
          explorer: 'Make an object about a favourite animal with at least four properties (one of them an array) and print two of them.',
          challenger: 'Make an object for a book with five properties, then print a sentence about it using bracket notation with a variable.'
        },
        evaluate: 'The Playlist Manager should meet its requirements. Quiz target: ≥70% across Level 6 and on Lessons 7.1–7.4. Look for students choosing arrays for lists and objects for one thing with many facts. Needs revision if they forget commas between properties or use = instead of : inside an object.',
        milestone: 'Level 6 complete: Playlist Manager — award the Array Ace badge 📚'
      },
      {
        week: 16, month: 4, title: 'Things with Superpowers', levels: [7],
        goals: [
          'Update, add and delete properties.',
          'Give objects methods and use the keyword this.',
          'Build nested objects and arrays of objects.',
          'Model real things and loop through objects.'
        ],
        sessions: [
          {
            n: 1, title: 'Changing Objects and Methods', teach: ['l7-5', 'l7-6'], minutes: 60,
            plan: 'Warm-up (5 min): dot-or-bracket quick-fire. Teach (12 min): Lesson 7.5 (Changing Properties) — update, add and delete. Break (3 min). Teach (15 min): Lesson 7.6 (Object Methods) — functions that live inside objects; this means "the object I belong to". Demo (10 min): the "Virtual Pet" Playground example. Practice (10 min): core practice for both lessons. Wrap-up (5 min): "What does this mean inside pet.feed()?"',
            demo: [
              'Open "Virtual Pet": call feed() and play() several times and watch the numbers change',
              'Add a new property (favouriteToy) and delete one with delete',
              'Add a new method, sleep(), together'
            ],
            exercises: {
              explorer: 'Lesson 7.5 and 7.6 practice: core + Explorer questions (finish at home).',
              challenger: 'Lesson 7.5 and 7.6 practice: core + Challenger questions and both Challenges.'
            }
          },
          {
            n: 2, title: 'Objects Inside Objects', teach: ['l7-7'], minutes: 55,
            plan: 'Warm-up (5 min): "this" flashcards. Teach (15 min): Lesson 7.7 (Nested Objects) — objects inside objects, and arrays of objects. Demo (10 min): the "Character Sheet" Playground example. Break (3 min). Practice (17 min): practice questions. Wrap-up (5 min): read a long path such as hero.stats.magic out loud, step by step.',
            demo: [
              'Open "Character Sheet": add an item to the backpack and a new stat',
              'Follow the path hero.stats.speed like directions: "go into hero, then into stats, then take speed"',
              'Loop through an array of objects (the team) with for...of'
            ],
            exercises: {
              explorer: 'Lesson 7.7 practice: core + Explorer questions. Draw the hero object as boxes inside boxes.',
              challenger: 'Lesson 7.7 practice: core + Challenger questions and the Challenge.'
            }
          },
          {
            n: 3, title: 'Real-World Objects', teach: ['l7-8'], minutes: 55,
            plan: 'Warm-up (5 min): nested-path quiz. Teach (15 min): Lesson 7.8 (Real-World Object Examples) — model real things and loop through an object\'s properties. Demo (10 min): model the room you are in as an object together. Break (3 min). Practice (17 min): practice questions. Wrap-up (5 min): each student describes an object they would build for their favourite game.',
            demo: [
              'Model the room: const room = { name: "kitchen", windows: 2, items: [...] }',
              'Loop through the stats in "Character Sheet" with for...in',
              'Search an array of objects for the one with the highest score'
            ],
            exercises: {
              explorer: 'Lesson 7.8 practice: core + Explorer questions.',
              challenger: 'Lesson 7.8 practice: core + Challenger questions and the Challenge.'
            }
          }
        ],
        revision: {
          title: 'Week 16 revision: methods and nesting',
          activities: [
            'Flashcards for Lessons 7.5–7.8',
            'Redo wrong quiz questions',
            'Draw a nested object as boxes inside boxes, then write the code for it',
            'Bug hunt: a method using name instead of this.name'
          ]
        },
        homework: {
          explorer: 'Give the "Virtual Pet" two new methods (sleep and bath) that change its properties, and test them.',
          challenger: 'Build an array of three pet objects and write a loop that prints the happiest pet\'s name.'
        },
        evaluate: 'Look for correct use of this inside methods, confident reading of nested paths, and loops over arrays of objects. Quiz target: ≥70% on Lessons 7.5–7.8. Needs revision if they write this outside an object or cannot find a value two levels deep.'
      },
      {
        week: 17, month: 4, title: 'Hello, Web Page!', levels: [7, 8],
        goals: [
          'Finish the Football Card Collection project.',
          'Explain the DOM as a family tree of page elements.',
          'Recognise tags, attributes, ids and classes.',
          'Grab elements with getElementById() and querySelector().'
        ],
        sessions: [
          {
            n: 1, title: 'Project: Football Card Collection', teach: ['l7-p'], minutes: 60,
            plan: 'Introduce (5 min): read the mission briefing. Plan (5 min): sketch one card object on paper — which properties does a card need? Build (35 min, with a 3-minute break): Explorer milestone first, then search and ranking. Test (8 min): search for players that do and do not exist. Show and tell (7 min).',
            demo: [
              'Sketch a player card on paper and turn each fact into a property',
              'Model looping through the collection to find the best player'
            ],
            exercises: {
              explorer: 'Football Card Collection: the Explorer milestone, then the core requirements.',
              challenger: 'Football Card Collection: all requirements plus at least two extensions.'
            }
          },
          {
            n: 2, title: 'The DOM Family Tree', teach: ['l8-1', 'l8-2'], minutes: 60,
            plan: 'Warm-up (5 min): "Everything so far has been in the console. Today JavaScript starts changing real web pages!" Teach (15 min): Lesson 8.1 (What is the DOM?) — the page as a family tree: html is the grandparent, body the parent, headings and buttons the children. Break (3 min). Teach (15 min): Lesson 8.2 (Understanding HTML Elements) — tags, attributes, ids and classes. Demo (10 min): inspect a Playground example\'s HTML. Practice (7 min): core practice for both lessons (the rest at home). Wrap-up (5 min): draw the family tree of a tiny page.',
            demo: [
              'Draw the DOM tree of a five-element page on paper',
              'Open the "Click Counter" Playground example and find every id in the HTML panel',
              'Right-click → Inspect on a real web page and expand the tree'
            ],
            exercises: {
              explorer: 'Lesson 8.1 and 8.2 practice: core + Explorer questions (finish at home).',
              challenger: 'Lesson 8.1 and 8.2 practice: core + Challenger questions and both Challenges.'
            }
          },
          {
            n: 3, title: 'Finding Elements', teach: ['l8-3', 'l8-4'], minutes: 60,
            plan: 'Warm-up (5 min): id or class? quick-fire. Teach (13 min): Lesson 8.3 (getElementById()) — grab one element by its id. Break (3 min). Teach (14 min): Lesson 8.4 (querySelector()) — find elements with CSS selectors (#id, .class, tag). Demo (10 min): grab elements in a Playground example and console.log them. Practice (10 min): core practice for both lessons. Wrap-up (5 min): "What does getElementById give back if the id is spelt wrong?" (null).',
            demo: [
              'In the "Click Counter" example, grab the count element and log its textContent',
              'querySelector("#count") versus querySelector(".count") versus querySelector("p")',
              'Spell an id wrong and read the "Cannot read properties of null" error'
            ],
            exercises: {
              explorer: 'Lesson 8.3 and 8.4 practice: core + Explorer questions (finish at home).',
              challenger: 'Lesson 8.3 and 8.4 practice: core + Challenger questions and both Challenges.'
            }
          }
        ],
        revision: {
          title: 'Level 7 review and DOM basics',
          activities: [
            'Flashcards for all of Level 7 and Lessons 8.1–8.4',
            'Redo wrong quiz questions from Level 7',
            'DOM tree drawing: draw the tree for a page, then check it with Inspect',
            'Selector snap: show a selector (#title, .card, button) and they point at what it finds'
          ]
        },
        homework: {
          explorer: 'In the Playground, write a tiny page with a heading and two paragraphs (each with an id) and log each one with getElementById().',
          challenger: 'Add a "top scorer" feature to the Football Card Collection, and write a page where querySelector() finds an element by class.'
        },
        evaluate: 'The Football Card Collection should meet its requirements. Quiz target: ≥70% across Level 7 and on Lessons 8.1–8.4. Look for students who can explain ids versus classes and read a null error. Needs revision if they put a # inside getElementById("#title").',
        milestone: 'Level 7 complete: Football Card Collection — award the Object Architect badge 🗂️'
      },

      /* ============================ MONTH 5 ============================ */
      {
        week: 18, month: 5, title: 'Changing the Page', levels: [8],
        goals: [
          'Change what a page says with textContent.',
          'Change colours and sizes with style and classList.',
          'Create new elements, add them to the page, and remove them.'
        ],
        sessions: [
          {
            n: 1, title: 'Changing Text', teach: ['l8-5'], minutes: 50,
            plan: 'Warm-up (5 min): selector quick-fire. Teach (15 min): Lesson 8.5 (Changing Text) — grab it, then set textContent. Demo (10 min): change a heading, a score and a message from JavaScript. Practice (15 min): practice questions. Wrap-up (5 min): "What two steps do you always do to change text on a page?" (grab it, then change it).',
            demo: [
              'Change a heading from "Hello" to each student\'s name',
              'Show the score in a paragraph and update it from a variable',
              'Join text and numbers into a message with +'
            ],
            exercises: {
              explorer: 'Lesson 8.5 practice: core + Explorer questions.',
              challenger: 'Lesson 8.5 practice: core + Challenger questions and the Challenge.'
            }
          },
          {
            n: 2, title: 'Changing Styles', teach: ['l8-6'], minutes: 55,
            plan: 'Warm-up (5 min): change-the-text challenge. Teach (15 min): Lesson 8.6 (Changing Styles) — element.style for one-off changes, classList.add/remove/toggle for ready-made looks. Demo (10 min): the "Colour Changer" Playground example. Break (3 min). Practice (17 min): practice questions. Wrap-up (5 min): "Why is classList often tidier than style?"',
            demo: [
              'Open "Colour Changer": add a new colour button and a new colour in the array',
              'CSS property names in JavaScript: background-color becomes backgroundColor',
              'Toggle a "dark mode" class on and off'
            ],
            exercises: {
              explorer: 'Lesson 8.6 practice: core + Explorer questions. Add a fourth button to "Colour Changer".',
              challenger: 'Lesson 8.6 practice: core + Challenger questions and the Challenge.'
            }
          },
          {
            n: 3, title: 'Create and Remove', teach: ['l8-7', 'l8-8'], minutes: 60,
            plan: 'Warm-up (5 min): style-or-class quiz. Teach (15 min): Lesson 8.7 (Creating HTML Elements) — createElement, set its text, then appendChild. Break (3 min). Teach (12 min): Lesson 8.8 (Removing Elements) — element.remove(). Demo (8 min): build a list from an array, then remove items. Practice (12 min): core practice for both lessons. Wrap-up (5 min): "What are the three steps to add a new element?" (create, fill, add).',
            demo: [
              'Build a list item from scratch: createElement("li"), set textContent, appendChild',
              'Loop through an array of snacks and create one list item for each',
              'Remove the first list item with remove()'
            ],
            exercises: {
              explorer: 'Lesson 8.7 and 8.8 practice: core + Explorer questions (finish at home).',
              challenger: 'Lesson 8.7 and 8.8 practice: core + Challenger questions and both Challenges.'
            }
          }
        ],
        revision: {
          title: 'Week 18 revision: changing pages',
          activities: [
            'Flashcards for Lessons 8.5–8.8',
            'Redo wrong quiz questions',
            'Spot the difference: run two versions of a page and say which line made each change',
            'Speed build: make a list of three items appear using createElement'
          ]
        },
        homework: {
          explorer: 'Make a "favourite things" page: an array of five things turned into list items with createElement.',
          challenger: 'Make a page that builds a coloured box for every number in an array, with each box\'s width set from the number.'
        },
        evaluate: 'Look for the grab-then-change habit, correct camelCase style names, and the create → fill → add pattern. Quiz target: ≥70% on Lessons 8.5–8.8. Needs revision if they forget appendChild (the element is created but never appears).'
      },
      {
        week: 19, month: 5, title: 'Pages That Listen', levels: [8],
        goals: [
          'Make pages react to events with addEventListener.',
          'Handle button clicks and read what users type in input boxes.',
          'Combine everything into an interactive page.'
        ],
        sessions: [
          {
            n: 1, title: 'Event Listeners', teach: ['l8-9'], minutes: 55,
            plan: 'Warm-up (5 min): create-an-element recap. Teach (15 min): Lesson 8.9 (Event Listeners) — the page "listens" for something to happen, then runs your function. Demo (10 min): the "Arrow-Key Mover" Playground example. Break (3 min). Practice (17 min): practice questions. Wrap-up (5 min): "What two things does addEventListener need?" (the event name and the function to run).',
            demo: [
              'Unplugged: "When I clap, you wave" — the clap is the event, the wave is the function',
              'Open "Arrow-Key Mover", click the game area and steer the rocket to the star',
              'Pass a function name versus calling it: addEventListener("click", go) not go()'
            ],
            exercises: {
              explorer: 'Lesson 8.9 practice: core + Explorer questions. Change the step size in "Arrow-Key Mover".',
              challenger: 'Lesson 8.9 practice: core + Challenger questions and the Challenge. Make the rocket wrap around to the other side of the game area.'
            }
          },
          {
            n: 2, title: 'Buttons and Input Boxes', teach: ['l8-10'], minutes: 55,
            plan: 'Warm-up (5 min): event-listener quick-fire. Teach (15 min): Lesson 8.10 (Button Click Events) — buttons, input boxes and reading .value (and that it is always text!). Demo (10 min): the "Click Counter" and "Magic 8-Ball" Playground examples. Break (3 min). Practice (17 min): practice questions. Wrap-up (5 min): "Why do we need Number() on an input\'s value?"',
            demo: [
              'Open "Click Counter": change the milestone messages',
              'Open "Magic 8-Ball": type a question and shake; then add your own answers to the array',
              'Read a number from an input box and add 1 — first without Number(), then with it'
            ],
            exercises: {
              explorer: 'Lesson 8.10 practice: core + Explorer questions.',
              challenger: 'Lesson 8.10 practice: core + Challenger questions and the Challenge.'
            }
          },
          {
            n: 3, title: 'Interactive Web Pages', teach: ['l8-11'], minutes: 60,
            plan: 'Warm-up (5 min): show one change each made to a Playground example. Teach (15 min): Lesson 8.11 (Interactive Web Pages) — plan the HTML, then the CSS, then the JavaScript; keep data in variables and update the page from them. Break (3 min). Build (30 min): the lesson\'s interactive page, step by step. Wrap-up (7 min): test each other\'s pages.',
            demo: [
              'Plan a page on paper first: what can be clicked, and what changes when it is?',
              'The pattern: data in variables → a function that updates the page → event listeners that change the data and call that function'
            ],
            exercises: {
              explorer: 'Lesson 8.11 practice: core + Explorer questions.',
              challenger: 'Lesson 8.11 practice: core + Challenger questions and the Challenge.'
            }
          }
        ],
        revision: {
          title: 'Week 19 revision: events',
          activities: [
            'Flashcards for Lessons 8.9–8.11',
            'Redo wrong quiz questions',
            'Event detectives: open a Playground example and list every event listener and what it does',
            'Bug hunt: a listener with go() instead of go, and an input value used without Number()'
          ]
        },
        homework: {
          explorer: 'Make a page with a button that changes a message and a colour each time it is clicked.',
          challenger: 'Make a page with an input box and a button that adds whatever is typed to a list on the page, ignoring empty input.'
        },
        evaluate: 'Look for listeners attached with a function (not a function call), values read from inputs and converted when needed, and pages that update from variables. Quiz target: ≥70% on Lessons 8.9–8.11. Needs revision if they put the listener code inside the function it calls, or nothing happens because an id is misspelt.'
      },
      {
        week: 20, month: 5, title: 'Scoreboards and Shortcuts', levels: [8, 9],
        goals: [
          'Finish the Interactive Scoreboard project.',
          'Build strings with template literals.',
          'Unpack arrays and objects with destructuring.',
          'Copy and combine with spread, and collect arguments with rest parameters.'
        ],
        sessions: [
          {
            n: 1, title: 'Project: Interactive Scoreboard', teach: ['l8-p'], minutes: 60,
            plan: 'Introduce (5 min): read the mission briefing — a two-team scoreboard. Plan (5 min): sketch the page and list every button and what it changes. Build (35 min, with a 3-minute break): HTML first, then CSS, then one button at a time. Test (8 min): play a pretend match. Show and tell (7 min): each student demos their scoreboard.',
            demo: [
              'Sketch the scoreboard layout on paper with ids labelled',
              'Model the "data → update the page" pattern from Lesson 8.11'
            ],
            exercises: {
              explorer: 'Interactive Scoreboard: the Explorer milestone, then the core requirements.',
              challenger: 'Interactive Scoreboard: all requirements plus at least two extensions.'
            }
          },
          {
            n: 2, title: 'Template Literals and Destructuring', teach: ['l9-1', 'l9-2'], minutes: 60,
            plan: 'Warm-up (5 min): "Level 9: modern JavaScript superpowers!" Teach (13 min): Lesson 9.1 (Template Literals) — backticks and ${ } placeholders replace lots of + signs. Demo (7 min): the "Mad Libs" Playground example. Break (3 min). Teach (15 min): Lesson 9.2 (Destructuring) — unpack values from arrays and objects in one line. Practice (12 min): core practice for both lessons. Wrap-up (5 min): rewrite one old + string as a template literal.',
            demo: [
              'Open "Mad Libs" and swap in the silliest words they can think of',
              'Rewrite "Hello, " + name + "! You are " + age + "." with backticks',
              'const { name, age } = pet; — unpack an object in one line'
            ],
            exercises: {
              explorer: 'Lesson 9.1 and 9.2 practice: core + Explorer questions (finish at home).',
              challenger: 'Lesson 9.1 and 9.2 practice: core + Challenger questions and both Challenges.'
            }
          },
          {
            n: 3, title: 'Spread and Rest', teach: ['l9-3', 'l9-4'], minutes: 55,
            plan: 'Warm-up (5 min): template-literal quick-fire. Teach (13 min): Lesson 9.3 (Spread Operator) — ... spreads items out to copy or combine. Break (3 min). Teach (12 min): Lesson 9.4 (Rest Parameters) — ... collects any number of arguments into an array. Demo (7 min): same three dots, two jobs. Practice (12 min): core practice for both lessons. Wrap-up (3 min): "How can you tell spread from rest?" (rest is in the function\'s brackets).',
            demo: [
              'Combine two snack arrays with [...a, ...b]',
              'Copy an array with spread and show the original does not change',
              'function total(...numbers) — call it with 2, then 5 arguments'
            ],
            exercises: {
              explorer: 'Lesson 9.3 and 9.4 practice: core + Explorer questions (finish at home).',
              challenger: 'Lesson 9.3 and 9.4 practice: core + Challenger questions and both Challenges.'
            }
          }
        ],
        revision: {
          title: 'Level 8 review and modern shortcuts',
          activities: [
            'Flashcards for all of Level 8 and Lessons 9.1–9.4',
            'Redo wrong quiz questions from Level 8',
            'Makeover: rewrite three old + strings as template literals',
            'Predict-the-output for spread and destructuring'
          ]
        },
        homework: {
          explorer: 'Rewrite the messages in their Interactive Scoreboard using template literals.',
          challenger: 'Write a function biggest(...numbers) that uses rest parameters and returns the largest number.'
        },
        evaluate: 'The Interactive Scoreboard should meet its requirements and both students should explain how one button works. Quiz target: ≥70% across Level 8 and on Lessons 9.1–9.4. Needs revision if they use normal quotes instead of backticks with ${ }, or confuse spread and rest.',
        milestone: 'Level 8 complete: Interactive Scoreboard — award the DOM Developer badge 🖱️'
      },
      {
        week: 21, month: 5, title: 'Functions as Helpers', levels: [9],
        goals: [
          'Pass a function into another function as a callback.',
          'Transform lists with map() and pick items with filter().',
          'Boil a list down to one value with reduce().'
        ],
        sessions: [
          {
            n: 1, title: 'Callbacks', teach: ['l9-5'], minutes: 55,
            plan: 'Warm-up (5 min): spread-or-rest quiz. Teach (15 min): Lesson 9.5 (Callbacks) — handing a function to another function to run later, like leaving instructions for a babysitter. Demo (10 min): they already used callbacks with addEventListener and forEach! Break (3 min). Practice (17 min): practice questions. Wrap-up (5 min): "Where have you already used a callback?"',
            demo: [
              'addEventListener("click", function () { … }) — the function is a callback',
              'forEach on an array with an arrow function callback',
              'Write doTwice(callback) and pass it different functions'
            ],
            exercises: {
              explorer: 'Lesson 9.5 practice: core + Explorer questions.',
              challenger: 'Lesson 9.5 practice: core + Challenger questions and the Challenge.'
            }
          },
          {
            n: 2, title: 'map() and filter()', teach: ['l9-6'], minutes: 60,
            plan: 'Warm-up (5 min): callback flashcards. Teach (15 min): Lesson 9.6 (map() and filter()) — map is a machine that changes every item; filter is a sieve that keeps only some. Demo (10 min): the "Map & Filter Shopping" Playground example. Break (3 min). Practice (22 min): practice questions. Wrap-up (5 min): "Which one keeps the same number of items?" (map).',
            demo: [
              'Unplugged: a "map machine" that doubles every number card, and a "filter sieve" that keeps only the even ones',
              'Open "Map & Filter Shopping": change the prices and add a new item',
              'Chain filter() then map() in one line'
            ],
            exercises: {
              explorer: 'Lesson 9.6 practice: core + Explorer questions.',
              challenger: 'Lesson 9.6 practice: core + Challenger questions and the Challenge.'
            }
          },
          {
            n: 3, title: 'reduce()', teach: ['l9-7'], minutes: 55,
            plan: 'Warm-up (5 min): map-or-filter quick-fire. Teach (15 min): Lesson 9.7 (reduce()) — a snowball rolling down a hill, collecting each item into one total. Demo (10 min): trace reduce() in a table (total, item, new total). Break (3 min). Practice (17 min): practice questions. Wrap-up (5 min): "What is the 0 at the end of reduce for?" (the starting value).',
            demo: [
              'Trace basket.reduce((sum, thing) => sum + thing.price, 0) one row at a time',
              'Use reduce() to find the highest score',
              'Forget the starting value and see what goes wrong'
            ],
            exercises: {
              explorer: 'Lesson 9.7 practice: core + Explorer questions. Fill in two reduce() trace tables.',
              challenger: 'Lesson 9.7 practice: core + Challenger questions and the Challenge.'
            }
          }
        ],
        revision: {
          title: 'Week 21 revision: map, filter and reduce',
          activities: [
            'Flashcards for Lessons 9.5–9.7',
            'Redo wrong quiz questions',
            '"Which tool?" cards: change every item (map), keep some (filter), boil down to one (reduce)',
            'Rewrite an old for loop using map() or filter()'
          ]
        },
        homework: {
          explorer: 'Make an array of five numbers: use map() to double them and filter() to keep the ones over 10.',
          challenger: 'Take an array of pupil objects with marks: filter those who passed, map them to names, and use reduce() to find the class average.'
        },
        evaluate: 'Look for return inside multi-line callbacks, picking the right tool for the job, and a starting value in reduce(). Quiz target: ≥70% on Lessons 9.5–9.7. Needs revision if map() is used just to print (forEach is better) or filter() callbacks do not return true/false.'
      },
      {
        week: 22, month: 5, title: 'Saving and Waiting', levels: [9],
        goals: [
          'Handle errors with try and catch instead of crashing.',
          'Turn data into JSON text and back again.',
          'Save data in local storage so it survives a refresh.',
          'Understand promises: code that finishes later.'
        ],
        sessions: [
          {
            n: 1, title: 'Errors and JSON', teach: ['l9-8', 'l9-9'], minutes: 60,
            plan: 'Warm-up (5 min): reduce() trace. Teach (13 min): Lesson 9.8 (try and catch) — a safety net under a tightrope walker. Demo (5 min): catch a deliberate error and show a friendly message. Break (3 min). Teach (15 min): Lesson 9.9 (JSON) — JSON.stringify() packs data into text, JSON.parse() unpacks it. Practice (14 min): core practice for both lessons. Wrap-up (5 min): "Why does JSON.parse() often live inside try?" (bad text throws an error).',
            demo: [
              'try { JSON.parse("not json") } catch (error) { console.log(error.message); }',
              'Stringify an object, look at the text, then parse it back into an object',
              'Use throw new Error("…") to make your own error'
            ],
            exercises: {
              explorer: 'Lesson 9.8 and 9.9 practice: core + Explorer questions (finish at home).',
              challenger: 'Lesson 9.8 and 9.9 practice: core + Challenger questions and both Challenges.'
            }
          },
          {
            n: 2, title: 'Local Storage', teach: ['l9-10'], minutes: 55,
            plan: 'Warm-up (5 min): stringify-or-parse quick-fire. Teach (15 min): Lesson 9.10 (Local Storage) — the browser\'s little notebook: setItem, getItem, removeItem; it only stores text, so use JSON for arrays and objects. Demo (10 min): the "Local Storage Notes" Playground example. Break (3 min). Practice (17 min): practice questions. Wrap-up (5 min): "What happens to normal variables when you refresh? What about local storage?"',
            demo: [
              'Open "Local Storage Notes": add notes, then press Run again and see them come back',
              'Save a number, refresh, read it back — then save an array without JSON and see "[object Object]" problems',
              'Find saved data in the browser tools (Application → Local Storage)'
            ],
            exercises: {
              explorer: 'Lesson 9.10 practice: core + Explorer questions.',
              challenger: 'Lesson 9.10 practice: core + Challenger questions and the Challenge.'
            }
          },
          {
            n: 3, title: 'Promises', teach: ['l9-11'], minutes: 60,
            plan: 'Warm-up (5 min): local-storage quiz. Teach (15 min): Lesson 9.11 (Promises) — a restaurant buzzer: it promises to buzz later when the food is ready (or that something went wrong). Demo (10 min): the "Promise Pizza Order" Playground example. Break (3 min). Practice (22 min): practice questions. Wrap-up (5 min): "Why does the last console.log() print first?"',
            demo: [
              'setTimeout: predict the order of three messages, then run',
              'Open "Promise Pizza Order": change the waiting times, then set ovenWorking to false',
              'Draw a timeline of what happens at 0 s, 1 s and 2.5 s'
            ],
            exercises: {
              explorer: 'Lesson 9.11 practice: core + Explorer questions. Draw the timeline for the pizza order.',
              challenger: 'Lesson 9.11 practice: core + Challenger questions and the Challenge.'
            }
          }
        ],
        revision: {
          title: 'Week 22 revision: saving and waiting',
          activities: [
            'Flashcards for Lessons 9.8–9.11',
            'Redo wrong quiz questions',
            'Timeline game: put the console messages of an async program in order',
            'JSON round trip: stringify an object on paper, then parse it back'
          ]
        },
        homework: {
          explorer: 'Make a page that remembers the visitor\'s favourite colour in local storage and uses it as the background next time.',
          challenger: 'Make a page that saves an array of high scores in local storage with JSON, using try/catch around JSON.parse().'
        },
        evaluate: 'Look for JSON used with local storage, friendly error messages in catch, and correct predictions of async order. Quiz target: ≥70% on Lessons 9.8–9.11. Needs revision if they expect setTimeout code to run straight away — redo the timeline activity.'
      },

      /* ============================ MONTH 6 ============================ */
      {
        week: 23, month: 6, title: 'Live Data and First Apps', levels: [9, 10],
        goals: [
          'Write waiting code with async and await, and fetch live data.',
          'Finish the Movie Night Picker project.',
          'Build the Counter App and Digital Clock projects.'
        ],
        sessions: [
          {
            n: 1, title: 'async, await and fetch', teach: ['l9-12'], minutes: 60,
            plan: 'Warm-up (5 min): promise timeline recap. Teach (15 min): Lesson 9.12 (async and await) — await means "wait here for the promise", so async code reads like normal code; fetch() asks a server for data. Demo (10 min): the "Live Weather" Playground example. Break (3 min). Practice (22 min): practice questions. Wrap-up (5 min): "What should a page show if the internet is down?"',
            demo: [
              'Open "Live Weather": change the latitude and longitude to another city',
              'Turn off Wi-Fi (or break the URL) and watch the catch block show a friendly message',
              'Look at the raw JSON the weather service sends back'
            ],
            exercises: {
              explorer: 'Lesson 9.12 practice: core + Explorer questions.',
              challenger: 'Lesson 9.12 practice: core + Challenger questions and the Challenge.'
            }
          },
          {
            n: 2, title: 'Project: Movie Night Picker', teach: ['l9-p'], minutes: 60,
            plan: 'Introduce (5 min): read the mission briefing. Plan (5 min): which modern tools will each feature use (filter, map, local storage)? Build (35 min, with a 3-minute break): Explorer milestone first, then saving favourites. Test (8 min): refresh the page and check favourites survive. Show and tell (7 min).',
            demo: [
              'Model filtering the movie list by genre with filter()',
              'Model saving and loading favourites with JSON and local storage'
            ],
            exercises: {
              explorer: 'Movie Night Picker: the Explorer milestone, then the core requirements.',
              challenger: 'Movie Night Picker: all requirements plus at least two extensions.'
            }
          },
          {
            n: 3, title: 'Counter App and Digital Clock', teach: ['l10-1', 'l10-2'], minutes: 60,
            plan: 'Warm-up (5 min): "Level 10: real apps!" Build (22 min): the Counter App project together — up, down, reset, colour feedback and limits. Break (3 min). Build (25 min): start the Digital Clock project — the "Digital Clock" Playground example shows setInterval ticking every second; students build their own and finish at home. Wrap-up (5 min): show both apps running.',
            demo: [
              'Run the "Digital Clock" Playground example and switch between 12- and 24-hour time',
              'setInterval(updateClock, 1000) — what would happen with 100 instead of 1000?'
            ],
            exercises: {
              explorer: 'Counter App: core requirements in class. Digital Clock: the Explorer version (time only) at home.',
              challenger: 'Counter App with extensions in class. Digital Clock: full requirements including the date and the 12/24-hour switch at home.'
            }
          }
        ],
        revision: {
          title: 'Level 9 review',
          activities: [
            'Flashcards for all of Level 9',
            'Redo every wrong quiz question from Level 9',
            '"Modern makeover": rewrite an old project function with template literals and map/filter',
            'Async order challenge: predict the order of messages from a program with await'
          ]
        },
        homework: {
          explorer: 'Finish the Digital Clock. Add one new colour or style to the Counter App.',
          challenger: 'Finish the Digital Clock with all requirements, and add a "save the count" feature to the Counter App using local storage.'
        },
        evaluate: 'The Movie Night Picker should meet its requirements and favourites should survive a refresh. Quiz target: ≥70% across Level 9. From now on, judge progress by working projects: does it meet the requirements, can the student explain each part, and can they fix their own bugs?',
        milestone: 'Level 9 complete: Movie Night Picker — award the Modern JS badge 🚀'
      },
      {
        week: 24, month: 6, title: 'App Builders', levels: [10],
        goals: [
          'Build a working calculator with buttons and a display.',
          'Build two games with randomness and scores.',
          'Build a password generator with options.'
        ],
        sessions: [
          {
            n: 1, title: 'Project: Personal Calculator', teach: ['l10-3'], minutes: 60,
            plan: 'Warm-up (5 min): show the finished clocks. Plan (5 min): sketch the calculator grid and decide which variables hold the display and the numbers. Build (38 min, with a 3-minute break): follow the project steps — digits first, then operators, then equals and clear. Test (7 min): try 7 + 8, 9 × 9 and dividing by zero. Wrap-up (5 min): what was the trickiest bug?',
            demo: [
              'Model "one button at a time": make the 1 button work before adding the others',
              'Show a test list of sums to try before calling it finished'
            ],
            exercises: {
              explorer: 'Personal Calculator: the Explorer version (add and subtract), then the full requirements at home.',
              challenger: 'Personal Calculator: all requirements plus at least one extension (e.g. keyboard support or a memory button).'
            }
          },
          {
            n: 2, title: 'Project: Number Guessing Game', teach: ['l10-4'], minutes: 60,
            plan: 'Warm-up (5 min): play the guessing game out loud ("higher", "lower"). Plan (5 min): list the game\'s variables and messages. Build (38 min, with a 3-minute break): secret number, input and button, hints, guess counter, play again. Test (7 min): swap and play each other\'s games. Wrap-up (5 min): what is the smartest guessing strategy? (always guess the middle).',
            demo: [
              'Model console.log(secret) as a "cheat" while testing — and removing it afterwards',
              'Handle silly input: empty boxes and numbers out of range'
            ],
            exercises: {
              explorer: 'Number Guessing Game: the Explorer milestone, then the core requirements.',
              challenger: 'Number Guessing Game: all requirements plus at least two extensions (e.g. difficulty levels or a best score saved in local storage).'
            }
          },
          {
            n: 3, title: 'Rock Paper Scissors and Password Generator', teach: ['l10-5', 'l10-6'], minutes: 60,
            plan: 'Warm-up (5 min): a real best-of-three round of rock, paper, scissors. Build (25 min): the Rock Paper Scissors project — the computer\'s random choice, deciding the winner, keeping score. Break (3 min). Build (22 min): start the Random Password Generator project — pick random characters from a string in a loop; options and the strength meter are finished at home. Wrap-up (5 min): play each other\'s games.',
            demo: [
              'Draw the "who wins?" table for rock, paper and scissors before coding',
              'Pick a random character: chars[Math.floor(Math.random() * chars.length)]'
            ],
            exercises: {
              explorer: 'Rock Paper Scissors: core requirements in class. Password Generator: the Explorer version (fixed length) at home.',
              challenger: 'Rock Paper Scissors with extensions in class. Password Generator: full requirements with options at home.'
            }
          }
        ],
        revision: {
          title: 'Week 24 revision: app-building skills',
          activities: [
            'Flashcards for any lessons the app shows as due (spaced repetition)',
            'Code review: each student reads the other\'s calculator code and finds one thing they like and one improvement',
            'Bug clinic: bring one bug from this week and explain how it was fixed',
            'Quick quiz: Math.random() patterns — dice, coin flips and random array items'
          ]
        },
        homework: {
          explorer: 'Finish the Password Generator. Add a sound-free "winner" animation (a colour change) to Rock Paper Scissors.',
          challenger: 'Finish the Password Generator with every option, and add a "first to 5 wins" mode to Rock Paper Scissors.'
        },
        evaluate: 'For each project: does it meet the requirements, can the student explain how it works, and can they fix a bug you add on purpose? Look for planning before coding and testing with tricky inputs. Needs support if they copy code without understanding it — ask them to rebuild one feature from a blank file.'
      },
      {
        week: 25, month: 6, title: 'Real-World Apps', levels: [10],
        goals: [
          'Build a to-do list that saves tasks forever.',
          'Build a multiple-choice quiz with scoring and results.',
          'Build a weather app that fetches real live data.'
        ],
        sessions: [
          {
            n: 1, title: 'Project: To-Do List App', teach: ['l10-7'], minutes: 60,
            plan: 'Warm-up (5 min): "What features does a good to-do app need?" Plan (5 min): the tasks array of objects and the render function. Build (38 min, with a 3-minute break): add tasks, tick them off, delete them, then save to local storage. Test (7 min): refresh the page — are the tasks still there? Wrap-up (5 min): show and tell.',
            demo: [
              'Model the pattern: change the tasks array → save → render the list again',
              'Open the "Local Storage Notes" Playground example as a reminder of saving with JSON'
            ],
            exercises: {
              explorer: 'To-Do List App: the Explorer milestone (add and delete), then saving at home.',
              challenger: 'To-Do List App: all requirements plus at least two extensions (e.g. filters for done/not done, or editing tasks).'
            }
          },
          {
            n: 2, title: 'Project: Quiz Application', teach: ['l10-8'], minutes: 60,
            plan: 'Warm-up (5 min): each student writes two quiz questions on paper about something they love. Plan (5 min): store the questions as an array of objects. Build (38 min, with a 3-minute break): show a question, check the answer, move on, keep score, show results. Test (7 min): take each other\'s quizzes. Wrap-up (5 min): what made the results screen satisfying?',
            demo: [
              'Model one question object: { q, options, answer }',
              'Show how one "current question" number drives the whole quiz'
            ],
            exercises: {
              explorer: 'Quiz Application: the Explorer milestone, then the core requirements with their own questions.',
              challenger: 'Quiz Application: all requirements plus at least two extensions (e.g. a timer or shuffled questions).'
            }
          },
          {
            n: 3, title: 'Project: Weather App', teach: ['l10-9'], minutes: 60,
            plan: 'Warm-up (5 min): reopen the "Live Weather" Playground example. Plan (5 min): what happens when the user types a city? Build (38 min, with a 3-minute break): input and button, fetch with async/await, show the results, friendly errors. Test (7 min): try a real city, a made-up city and no internet. Wrap-up (5 min): show and tell.',
            demo: [
              'Look at the API response together and choose which values to show',
              'Model a loading message and an error message so the page is never just blank'
            ],
            exercises: {
              explorer: 'Weather App: the Explorer milestone (one fixed city), then the core requirements.',
              challenger: 'Weather App: all requirements plus at least two extensions (e.g. weather emojis or a 3-day forecast).'
            }
          }
        ],
        revision: {
          title: 'Week 25 revision: plan your capstone',
          activities: [
            'Flashcards for any lessons the app shows as due',
            'Redo wrong quiz questions from this week\'s projects',
            'Read the Final Capstone (Student Marks Calculator) brief and sketch the page on paper',
            'Make a checklist of the skills the capstone needs and tick off the ones they feel confident about'
          ]
        },
        homework: {
          explorer: 'Finish any unfinished project features from this week. Add five more questions to the quiz.',
          challenger: 'Add an extension to the Weather App, and write a plan for the capstone: data, functions and page layout.'
        },
        evaluate: 'Check that saved data survives a refresh, that the quiz scores correctly, and that the weather app handles errors kindly. Each student should explain the "data → render" pattern. If a project is unfinished, use the weekend slot to finish it — finishing matters more than extensions.'
      },
      {
        week: 26, month: 6, title: 'The Grand Finale', levels: [10],
        goals: [
          'Build a personal portfolio website to show off their projects.',
          'Build the Star Catcher mini-game with timing and levels.',
          'Complete the Final Capstone and present it at the show and tell celebration.'
        ],
        sessions: [
          {
            n: 1, title: 'Project: Personal Portfolio Website', teach: ['l10-10'], minutes: 60,
            plan: 'Warm-up (5 min): look back at every project from Level 1 to now. Plan (7 min): sketch the portfolio page — about me, project cards, a fun interactive touch. Build (38 min, with a 3-minute break): build the page and add project cards from an array of objects. Wrap-up (10 min): swap and give each other one compliment and one suggestion.',
            demo: [
              'Make project cards from an array of objects with createElement or template literals',
              'Add a fun touch from the Playground, such as the "Emoji Rain" or "Canvas Drawing Pad" examples'
            ],
            exercises: {
              explorer: 'Personal Portfolio Website: the Explorer milestone (about me and three project cards), then the core requirements.',
              challenger: 'Personal Portfolio Website: all requirements plus at least two extensions (e.g. a dark-mode toggle or project filters).'
            }
          },
          {
            n: 2, title: 'Project: Star Catcher Mini-Game', teach: ['l10-11'], minutes: 60,
            plan: 'Warm-up (5 min): play a quick round of the finished game if available, or the "Emoji Rain" Playground example. Plan (5 min): the game loop — stars appear, the player clicks, score and time update. Build (38 min, with a 3-minute break): follow the project steps. Test (7 min): play each other\'s games. Wrap-up (5 min): hand out the capstone brief again and agree each student\'s plan.',
            demo: [
              'setInterval for the timer and createElement for each star',
              'Remove stars that are clicked or have been on screen too long'
            ],
            exercises: {
              explorer: 'Star Catcher: the Explorer milestone, then the core requirements.',
              challenger: 'Star Catcher: all requirements plus at least two extensions (e.g. levels that speed up, or a saved high score).'
            }
          },
          {
            n: 3, title: 'Final Capstone and Show and Tell', teach: ['l10-12'], minutes: 90,
            plan: 'A longer, special final session. Build (60 min, with a 5-minute break): the Final Capstone (Student Marks Calculator) — enter pupils and marks, calculate averages and grades, show a report card; every level\'s skills in one app. Help only with hints. Show and tell (30 min): invite family; each student presents their portfolio, their favourite project and the capstone, explains one piece of code they are proud of, and answers one question. Finish with badges, certificates and cake!',
            demo: [
              'Show the capstone checklist made in week 25 and tick items off live',
              'Show and tell running order: portfolio → favourite project → capstone → "one thing I learned"'
            ],
            exercises: {
              explorer: 'Final Capstone: the Explorer milestone, then as many core requirements as possible (finish at home if needed).',
              challenger: 'Final Capstone: all requirements plus at least two extensions.'
            }
          }
        ],
        revision: {
          title: 'Course celebration and what next',
          activities: [
            'Finish and polish the Final Capstone if needed',
            'Make a "skills I have learned" poster covering all ten levels',
            'Choose a favourite project to keep improving over the holidays',
            'Plan what next: a bigger game, a website for a club, or a new language'
          ]
        },
        homework: {
          explorer: 'Add the capstone to their portfolio and show it to one more person.',
          challenger: 'Add the capstone to their portfolio and design their own next project with a requirements list.'
        },
        evaluate: 'Final evaluation: does each capstone meet its requirements, and can the student explain how it works and fix a small bug live? Compare a Level 1 program with the capstone to show how far they have come. Celebrate effort and growth, not just the finished code.',
        milestone: 'Course complete: Final Capstone and show and tell celebration — award the Project Builder badge 🏆 and certificates'
      }
    ]
  };
})();
