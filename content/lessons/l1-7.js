JSA.lesson({
  id: 'l1-7',
  title: 'Your First JavaScript Program',
  objectives: [
    'Write, run and change a "Hello, world!" program.',
    'Name every part of a `console.log` statement and say what it does.',
    'Explain what a statement is and why we end each one with a semicolon.',
    'Use quotes correctly around text and predict the order in which statements run.'
  ],
  explanation: [
    'Since the 1970s, programmers learning a new language have started with the same tiny program: one that shows the words **Hello, world!** It is a tradition — and today it is your turn.',
    'Here it is: `console.log("Hello, world!");`. Let\'s take it apart:\n- `console` is the console: the panel where messages appear.\n- The dot `.` means "look inside" — inside the console there are tools you can use.\n- `log` is the tool that *writes a message*, like writing in a logbook.\n- The round brackets `( )` hold the thing you want to show.\n- `"Hello, world!"` is the text to show, wrapped in quotes.\n- The semicolon `;` marks the end of the instruction.',
    'One complete instruction is called a **statement**. A statement is like a sentence, and the **semicolon** is like its full stop. JavaScript can often work out where a statement ends even if you forget the semicolon, but it sometimes guesses wrong — so good programmers always write it.',
    'A piece of text in quotes is called a **string** (think of a string of letters, like beads on a necklace). The quotes tell JavaScript where the text **starts** and **ends**. They are not shown in the output. JavaScript lets you use double quotes `"…"` or single quotes `\'…\'` — but the opening and closing quote must match. In this course we use double quotes.',
    'A program can have many statements. They run **one after another, from top to bottom**. Blank lines are ignored, so you can use them to group your statements and make your code easier to read.',
    'JavaScript is **case-sensitive**: capital letters and small letters are different. `console.log` must be all lowercase. `Console.log` or `console.Log` will cause an error.',
    'You may see lines starting with `//` in starter code. These are **comments**: notes for humans that JavaScript skips completely. You will learn all about them in Level 2.'
  ],
  keyTerms: [
    { term: 'statement', meaning: 'One complete instruction in a program, like a sentence. It usually ends with a semicolon.' },
    { term: 'semicolon', meaning: 'The `;` symbol that marks the end of a statement, like a full stop.' },
    { term: 'string', meaning: 'A piece of text inside quotes, such as `"Hello, world!"`.' },
    { term: 'case-sensitive', meaning: 'Capital and small letters count as different, so `Console` and `console` are not the same.' },
    { term: 'run', meaning: 'To make the computer carry out a program\'s statements.' },
    { term: 'output', meaning: 'What a program shows when it runs — for us, the messages in the console.' },
    { term: 'comment', meaning: 'A note in the code, starting with `//`, that JavaScript ignores.' }
  ],
  realLife: {
    emoji: '🎒',
    title: 'Your getting-ready-for-school checklist',
    text: 'Imagine a checklist stuck on your bedroom door: *Wake up. Brush teeth. Get dressed. Eat breakfast. Grab your bag.* Each line is **one complete instruction** — that is a **statement**. Each sentence ends with a full stop — that is the **semicolon**. You do them **from the top of the list to the bottom**. And if someone wrote "Gte dressed" you would still understand it… but JavaScript would not! Computers need every word spelled exactly right.'
  },
  visual: [
    {
      type: 'table',
      caption: 'The parts of a console.log statement',
      headers: ['Part', 'What it is', 'What it does'],
      rows: [
        ['console', 'The console', 'The panel where messages appear'],
        ['.', 'A dot', 'Means "look inside" the console for a tool'],
        ['log', 'The logging tool', 'Writes a message'],
        ['( )', 'Round brackets', 'Hold the thing you want to show'],
        ['"Hello, world!"', 'A string (text in quotes)', 'The message itself — the quotes are not shown'],
        [';', 'A semicolon', 'Ends the statement, like a full stop']
      ]
    },
    {
      type: 'steps',
      caption: 'How the engine runs a three-line program',
      items: [
        { title: 'console.log("Hello, world!");', text: 'Runs **first**, because it is at the top. Shows `Hello, world!`.' },
        { title: 'console.log("Good morning, Amir!");', text: 'Runs **second**. Shows `Good morning, Amir!` on the next line.' },
        { title: 'console.log("7:00 Wake up and stretch");', text: 'Runs **third**. When the last statement has run, the program ends.' }
      ]
    }
  ],
  syntax: {
    code: 'console.log("Your message here");',
    notes: [
      '`console.log` is always written in **lowercase**, with a dot in the middle.',
      'The message goes inside **round brackets**, wrapped in **matching quotes**.',
      'Finish every statement with a **semicolon** `;`.',
      'One statement per line keeps your code easy to read.'
    ]
  },
  example: {
    title: 'Hello, world! — and Amir\'s morning routine',
    code: `console.log("Hello, world!");
console.log("Good morning, Amir!");

console.log("7:00 Wake up and stretch");
console.log("7:10 Brush teeth for 2 minutes");
console.log("7:15 Put on school uniform");
console.log("7:30 Eat breakfast");
console.log("8:00 Grab school bag and go!");`,
    output: `Hello, world!
Good morning, Amir!
7:00 Wake up and stretch
7:10 Brush teeth for 2 minutes
7:15 Put on school uniform
7:30 Eat breakfast
8:00 Grab school bag and go!`
  },
  lineByLine: [
    { code: 'console.log("Hello, world!");', explain: 'The classic first program. `console.log` writes the string `"Hello, world!"` to the console. The quotes mark where the text starts and ends, so you see `Hello, world!` without them.' },
    { code: 'console.log("Good morning, Amir!");', explain: 'The second statement runs second, so its message appears on the line below. The comma *inside* the quotes is just part of the text.' },
    { code: 'console.log("7:00 Wake up and stretch");', explain: 'The routine starts. Notice that `7:00` is inside the quotes, so it is text, shown exactly as typed. The **blank line** above this statement is ignored by JavaScript: we used it to separate the greeting from the routine, and it does **not** make an empty line in the output.' },
    { code: 'console.log("7:10 Brush teeth for 2 minutes");', explain: 'Each statement is one instruction from the checklist. This one runs only after the one above it has finished.' },
    { code: 'console.log("8:00 Grab school bag and go!");', explain: 'The last statement runs last. Try moving it to the top of the program and running it — the computer will happily tell Amir to leave before he wakes up!' }
  ],
  mistakes: [
    {
      title: 'Forgetting the quotes around text',
      wrong: `console.log(Hello);`,
      right: `console.log("Hello");`,
      why: 'Without quotes, JavaScript thinks `Hello` is the name of something in your program, cannot find it, and shows an error: *Hello is not defined*. Quotes tell it: "this is just text".'
    },
    {
      title: 'Quotes that do not match',
      wrong: `console.log("Hello, world!');`,
      right: `console.log("Hello, world!");`,
      why: 'The string starts with a double quote, so JavaScript looks for another **double** quote to end it — and never finds one. You get a `SyntaxError`. Opening and closing quotes must be the same kind.'
    },
    {
      title: 'Capital letters in the wrong place',
      wrong: `Console.log("Hello, world!");`,
      right: `console.log("Hello, world!");`,
      why: 'JavaScript is case-sensitive. `Console` with a capital C is a different word that does not exist, so you get an error: *Console is not defined*.'
    },
    {
      title: 'Curly "smart" quotes',
      wrong: `console.log(“Hello, world!”);`,
      right: `console.log("Hello, world!");`,
      why: 'Word processors and some websites turn straight quotes into curly ones (“ ”). JavaScript only understands **straight** quotes, so curly ones cause a `SyntaxError`. Type your code in a code editor, not a word processor.'
    }
  ],
  teacher: {
    overview: 'Today they type and run real code on their own for the first time. The big ideas: a **statement** is one instruction ending with `;`, **text goes in matching quotes**, statements run **top to bottom**, and spelling and capitals must be **exact**. The "aha" is the moment the message they typed appears in the console — make it a celebration.',
    script: [
      'Say: "For about 50 years, programmers learning a new language have started by making the computer say Hello, world! Today you join that club."',
      'Let each student type `console.log("Hello, world!");` in the Playground **themselves** (no copy-paste) and run it with Ctrl/Cmd + Enter. Celebrate!',
      'Go through the parts table (visual). Point at each part of their own line and ask: "What does this bit do?"',
      'Ask them to change the message to their own name and run it again. Then add a second line. Ask: "Which line will appear first? Why?"',
      'Show the example. Run it. Then swap two lines and ask them to predict the new output before running.',
      'Break it on purpose: remove a quote, write `Console` with a capital C, use a single quote at one end. Run each and look at the red error together. Say: "Errors are clues. We will become error detectives in lesson 1.9."',
      'Mention comments: "Lines starting with `//` are notes for humans — JavaScript skips them."',
      'Practice questions, the challenge and the mini quiz.'
    ],
    questionsToAsk: [
      'What is a statement? (One complete instruction, like a sentence.)',
      'What does the semicolon do? (Marks the end of a statement, like a full stop.)',
      'Why does `"Hello"` need quotes? (To show it is text; without them JavaScript thinks it is a name in the program.)',
      'If a program has three `console.log` statements, which message appears first? (The one in the top statement.)',
      'Is `Console.log` the same as `console.log`? (No — JavaScript is case-sensitive.)'
    ],
    watchFor: [
      'Missing or mismatched quotes — by far the most common first-day bug.',
      'Capital letters: `Console.log`, `console.Log`.',
      'Typing `console.log` with a comma or space instead of the dot (`console,log`, `console log`).',
      'Thinking a blank line in the code makes a blank line in the output.'
    ],
    explorerTips: 'Do lots of tiny wins: Hello, world!, then their name, then their favourite food, one line at a time, running after every change. Keep the parts table on screen. Let them say each part out loud as they type it: "console — dot — log — bracket — quote — message — quote — bracket — semicolon".',
    challengerTips: 'Give them the challenge early: it mixes several bugs and an ordering puzzle. Ask why a semicolon *inside* quotes does not end the statement (challenger predict question). Ask them to find out what automatic semicolon insertion means.'
  },
  explorer: {
    analogy: 'Think of `console.log("Hello, world!");` as **posting a letter**:\n\n- `console` is the **post box**.\n- `.log` means **"post a message into it"**.\n- The brackets `( )` are the **envelope**.\n- The quotes `" "` are the **edges of the letter** inside, showing where your writing starts and stops.\n- The semicolon `;` is like **letting go** of the envelope: "Done! Send it!"\n\nWhen the program runs, your letter pops out in the console.'
  },
  challenger: {
    deeper: '**Automatic semicolon insertion.** When you leave out a semicolon, JavaScript tries to add one for you at the end of the line. Usually this works, but there are a few cases where it guesses differently from what you meant, causing confusing bugs. Writing semicolons yourself means you never have to wonder.\n\n**Inside quotes, nothing is code.** Once a string starts, everything up to the matching closing quote is just text — even semicolons, `//` and the word `console`. So `console.log("Stop; go");` shows `Stop; go` and does not end the statement early.\n\n**Single or double quotes?** `\'Hi\'` and `"Hi"` make exactly the same string. Teams pick one style and stick to it so the code looks consistent. Our course uses double quotes.',
    code: `console.log("Ready; steady;");
console.log("// this is not a comment");
// console.log("Am I shown?");
console.log('Single quotes work too');
console.log("Go!");`,
    output: `Ready; steady;
// this is not a comment
Single quotes work too
Go!`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'What is a **statement** in JavaScript?',
      options: ['A piece of text in quotes', 'One complete instruction, like a sentence', 'A blank line', 'A type of error'],
      answer: 1,
      hints: ['It usually ends with a semicolon.'],
      solution: 'A **statement** is one complete instruction. `console.log("Hi");` is one statement. Text in quotes is a *string*, which can be part of a statement.'
    },
    {
      id: 'p2', type: 'code',
      q: 'Write the classic first program. Make it show exactly: `Hello, world!`',
      starter: '',
      solutionCode: `console.log("Hello, world!");`,
      check: { output: 'Hello, world!' },
      hints: ['Start with `console.log(`.', 'Put `Hello, world!` in double quotes, close the bracket and add a semicolon. Watch the comma and the capital H.'],
      solution: '`console.log("Hello, world!");` — welcome to the club! Every part matters: lowercase `console.log`, the brackets, matching quotes and the semicolon.'
    },
    {
      id: 'p3', type: 'predict',
      q: 'What will this program show?',
      code: `console.log("Pack pencil case");
console.log("Pack lunch box");

console.log("Zip up bag");`,
      answer: 'Pack pencil case\nPack lunch box\nZip up bag',
      hints: ['Top to bottom.', 'Does a blank line in the code make a blank line in the output?'],
      solution: 'The three messages appear in order, top to bottom. The blank line in the code is ignored, so there is **no** gap in the output.'
    },
    {
      id: 'p4', type: 'tf',
      q: 'True or false: `console.log("Hi");` shows the quotes too, like this: `"Hi"`.',
      answer: false,
      hints: ['What job do the quotes do?'],
      solution: '**False.** It shows `Hi`. The quotes only tell JavaScript where the text starts and ends; they are not part of the message.'
    },
    {
      id: 'p5', type: 'fill',
      q: 'Fill in both blanks to complete the Hello, world! program.',
      code: `___.___("Hello, world!");`,
      blanks: [['console'], ['log']],
      output: 'Hello, world!',
      hints: ['Two words, joined by a dot, all lowercase.'],
      solution: '`console.log("Hello, world!");` — `console` is the console and `log` is the tool that writes the message.'
    },
    {
      id: 'p6', type: 'error',
      q: 'Kofi\'s program shows a `SyntaxError`. What is wrong?',
      code: `console.log("Good morning!');`,
      options: [
        'The message is too short.',
        'The quotes do not match: it starts with a double quote but ends with a single quote.',
        'There should be no semicolon.',
        '`console.log` cannot show an exclamation mark.'
      ],
      answer: 1,
      solutionCode: `console.log("Good morning!");`,
      output: 'Good morning!',
      hints: ['Look very closely at both ends of the message.'],
      solution: 'The string opens with `"` but closes with `\'`, so JavaScript never finds the end of the string. Use the **same** kind of quote at both ends: `console.log("Good morning!");`.'
    },
    {
      id: 'p7', type: 'code', track: 'explorer',
      q: 'Write a program that shows exactly: `Hi, I am learning to code!`',
      starter: '',
      solutionCode: `console.log("Hi, I am learning to code!");`,
      check: { output: 'Hi, I am learning to code!' },
      hints: ['It is just like Hello, world! with a different message.', 'console — dot — log — bracket — quote — message — quote — bracket — semicolon.'],
      solution: '`console.log("Hi, I am learning to code!");`. Well done — that is a complete JavaScript statement.'
    },
    {
      id: 'p8', type: 'mcq', track: 'explorer',
      q: 'Which line is written correctly?',
      options: ['console.log(Hello!);', 'Console.log("Hello!");', 'console.log("Hello!");', 'console log("Hello!");'],
      answer: 2,
      hints: ['Check for quotes, lowercase letters and the dot.'],
      solution: '`console.log("Hello!");` is correct. The others are missing quotes, use a capital C, or are missing the dot.'
    },
    {
      id: 'p9', type: 'predict', track: 'challenger',
      q: 'Tricky! Look carefully at what is inside quotes and what is not. What does this show?',
      code: `console.log("Ready; steady;");
console.log("// not a comment");
// console.log("Hidden");
console.log("Go!");`,
      answer: 'Ready; steady;\n// not a comment\nGo!',
      hints: ['Inside quotes, everything is just text — even semicolons and slashes.', 'Which line *starts* with `//` outside any quotes?'],
      solution: 'Line 1 shows `Ready; steady;` — the semicolons are inside the string, so they are just text. Line 2 shows `// not a comment` for the same reason. Line 3 **starts** with `//`, so the whole line is a comment and is skipped. Line 4 shows `Go!`.'
    },
    {
      id: 'p10', type: 'open', track: 'challenger',
      q: 'JavaScript can often add missing semicolons by itself. So why do programmers still write them?',
      hints: ['Does JavaScript always guess correctly?', 'Think about other people reading your code.'],
      solution: 'JavaScript\'s automatic semicolon insertion **sometimes guesses differently** from what you meant, which can cause confusing bugs. Writing semicolons yourself removes the guesswork, makes it clear where each statement ends, and keeps code consistent and easy for others to read. It is like using full stops in your writing even though people might work out where sentences end.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Fix and sort the morning program.** The starter code has **three bugs** that cause errors, one missing semicolon, and the lines are in the wrong order. Fix everything so the program shows exactly:\n\n`Hello, world!`\n`Step 1: Wake up`\n`Step 2: Get dressed`\n`Step 3: Eat breakfast`\n`Step 4: Go to school`',
    starter: 'console.log("Step 3: Eat breakfast");\nConsole.log("Hello, world!");\nconsole.log("Step 1: Wake up\');\nconsole.log("Step 4: Go to school")\nconsole.Log("Step 2: Get dressed");\n',
    solutionCode: `console.log("Hello, world!");
console.log("Step 1: Wake up");
console.log("Step 2: Get dressed");
console.log("Step 3: Eat breakfast");
console.log("Step 4: Go to school");`,
    check: { output: 'Hello, world!\nStep 1: Wake up\nStep 2: Get dressed\nStep 3: Eat breakfast\nStep 4: Go to school' },
    hints: [
      'Check every capital letter: `console.log` is all lowercase — look at the start **and** after the dot.',
      'Check that every string starts and ends with the same kind of quote.',
      'Once there are no errors, put the lines in order: the greeting first, then steps 1 to 4. Do not forget the missing semicolon!'
    ],
    solution: 'The bugs: `Console.log` (capital C), `"Step 1: Wake up\'` (mismatched quotes) and `console.Log` (capital L). The line for step 4 is also missing its semicolon. After fixing them, move the lines so `Hello, world!` comes first, then steps 1, 2, 3 and 4. Because JavaScript runs top to bottom, the order of the lines **is** the order of the output.'
  },
  quiz: [
    {
      q: 'What does `console.log("Hello, world!");` show?',
      options: ['"Hello, world!"', 'console.log', 'Hello, world!', 'Nothing'],
      answer: 2,
      hint: 'The quotes are not part of the message.',
      explain: 'It shows `Hello, world!` — the text inside the quotes, without the quotes.'
    },
    {
      q: 'What is the semicolon `;` for?',
      options: ['It marks the end of a statement', 'It makes text bold', 'It starts a comment', 'It adds two numbers'],
      answer: 0,
      hint: 'It is like a full stop.',
      explain: 'A semicolon ends a statement, just as a full stop ends a sentence.'
    },
    {
      q: 'Which of these will cause an error?',
      options: ['console.log("Hi");', 'console.log(\'Hi\');', 'console.log("Hi there!");', 'Console.log("Hi");'],
      answer: 3,
      hint: 'JavaScript is case-sensitive.',
      explain: '`Console` with a capital C does not exist, so JavaScript shows an error. Single quotes on both ends are fine.'
    },
    {
      q: 'Text inside quotes, like `"Hello"`, is called a…',
      options: ['number', 'string', 'semicolon', 'console'],
      answer: 1,
      hint: 'Think of letters threaded together like beads.',
      explain: 'Text in quotes is called a **string** — a string of characters.'
    },
    {
      q: 'What does this show?',
      code: `console.log("B");
console.log("A");
console.log("C");`,
      options: ['A B C on three lines', 'B, A, C on three lines', 'C, A, B on three lines', 'An error'],
      answer: 1,
      hint: 'JavaScript does not sort your messages — it runs top to bottom.',
      explain: 'Statements run in the order they are written: B, then A, then C.'
    }
  ],
  flashcards: [
    { front: 'What does `console.log("Hi");` do?', back: 'Shows the message `Hi` in the console.' },
    { front: 'What is a statement?', back: 'One complete instruction, ending with a semicolon — like a sentence ending with a full stop.' },
    { front: 'What is a string?', back: 'Text inside matching quotes, such as `"Hello, world!"`.' },
    { front: 'Is JavaScript case-sensitive?', back: 'Yes. `console.log` works; `Console.log` and `console.Log` cause errors.' }
  ],
  summary: [
    '`console.log("Hello, world!");` shows a message in the console — your first JavaScript program!',
    'A **statement** is one complete instruction; end each one with a **semicolon** `;`.',
    'Text goes inside **matching quotes** and is called a **string**. The quotes are not shown.',
    'Statements run **top to bottom**. Blank lines are ignored.',
    'JavaScript is **case-sensitive** and fussy about spelling: `console.log`, all lowercase.'
  ]
});
