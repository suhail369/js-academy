JSA.lesson({
  id: 'l3-6',
  title: 'Nested Conditions',
  objectives: [
    'Put an `if` statement inside another `if` or `else` block (nesting) to make a decision that depends on an earlier one.',
    'Trace nested conditions to work out which message prints.',
    'Decide when to nest and when to combine conditions with `&&` instead.',
    'Keep nested code readable with consistent indentation and matching braces.'
  ],
  explanation: [
    'Some decisions only make sense **after** another decision. At the cinema, the first question is "Do you have a ticket?" Only *if* the answer is yes does it make sense to ask the next question: "Are you old enough for this film?"',
    'A **nested condition** is an `if` statement placed *inside* the code block of another `if` (or `else`). The one on the outside is the **outer** if; the one inside is the **inner** if. The inner `if` is only ever checked when the outer block actually runs.',
    'Think of it like **doors one behind the other**. You only reach the second door if you get through the first. If the first door is locked, the second door does not matter.',
    '**Indentation becomes really important.** Every time you go one level deeper, indent 2 more spaces. Each `}` should line up with the line that opened its block. Then you can see at a glance which `else` belongs to which `if`.',
    '**Nest or combine?** If you only need one message for "both things are true", combining with `&&` is shorter and flatter: `if (hasTicket && age >= 15)`. Nesting is better when each step needs its **own** message or action. For example, "No ticket" is a different problem from "Too young", so the customer deserves a different message.',
    'Try not to nest more than two or three levels deep. If your code starts drifting far to the right, there is usually a tidier way to write it, often with `&&` or an else-if chain. Code that is easy for humans to read is called **readable**, and it is one of the most important qualities good code can have.',
    'In the example below you will meet the UK **12A** rating: anyone aged 12 or over can watch the film, and younger children can watch it too if an adult comes with them.'
  ],
  keyTerms: [
    { term: 'nested condition', meaning: 'An `if` statement inside the code block of another `if` or `else`.' },
    { term: 'outer / inner', meaning: 'The outer `if` contains the inner one. The inner `if` is only checked when the outer block runs.' },
    { term: 'indentation level', meaning: 'How far a line is pushed to the right. Each level of nesting adds 2 more spaces.' },
    { term: 'readable', meaning: 'Easy for a human to read and understand. Good indentation and not too much nesting make code readable.' }
  ],
  realLife: {
    emoji: '🎬',
    title: 'Getting into a film at the cinema',
    text: 'At the cinema door, the staff member first checks: **do you have a ticket?** No ticket → "Please go to the ticket desk." Ticket → *now* they check the film\'s age rating against your age. They would never ask your age before checking your ticket, because the second question only matters if the first answer was yes. That is a nested decision.'
  },
  visual: [
    {
      type: 'flow',
      caption: 'Two decisions, one after the other. The age check is only reached by people with a ticket.',
      nodes: [
        { kind: 'start', text: 'Customer arrives' },
        { kind: 'decision', text: 'Has a ticket?', yes: 'Go on to the age check', no: '"Please buy a ticket at the desk first."' },
        { kind: 'decision', text: 'Is age >= 12?', yes: '"Enjoy the film!"', no: 'Check for an adult' },
        { kind: 'decision', text: 'Came with an adult?', yes: '"Enjoy the film with your grown-up!"', no: '"Sorry, under-12s need an adult."' },
        { kind: 'end', text: '"Next customer, please!"' }
      ]
    },
    {
      type: 'nest',
      caption: 'Boxes inside boxes: the inner decision lives inside the outer if block, so it is only checked when hasTicket is true.',
      root: {
        label: 'The whole program',
        children: [
          {
            label: 'if (hasTicket) { … }',
            items: ['Only entered when hasTicket is true'],
            children: [
              { label: 'if (age >= 12) { … }', items: ['"Enjoy the film!"'] },
              { label: 'else if (comesWithAdult) { … }', items: ['"Enjoy the film with your grown-up!"'] },
              { label: 'else { … }', items: ['"Sorry, under-12s need an adult…"'] }
            ]
          },
          { label: 'else { … }', items: ['"Please buy a ticket at the desk first."'] }
        ]
      }
    },
    {
      type: 'compare',
      caption: 'Nest, or combine with &&?',
      columns: [
        { title: 'Nest when…', emoji: '🪆', points: ['each failed check needs its own message', 'the second question only makes sense after the first', 'different things happen at each step'] },
        { title: 'Combine with && when…', emoji: '🔗', points: ['you only care whether everything is true', 'one "yes" message and one "no" message are enough', 'you want flatter, shorter code'] }
      ]
    }
  ],
  syntax: {
    code: 'if (outerCondition) {\n  // runs when outerCondition is true\n  if (innerCondition) {\n    // runs when BOTH are true\n  } else {\n    // runs when outer is true but inner is false\n  }\n} else {\n  // runs when outerCondition is false (inner is never checked)\n}',
    notes: [
      'The inner `if` is only checked when the outer block runs.',
      'Indent each level 2 more spaces, and line up each `}` with the line that opened it.',
      'An `else` belongs to the `if` whose closing `}` it comes straight after. Braces make this clear.',
      'If all you need is "both are true", `&&` is usually simpler than nesting.'
    ]
  },
  example: {
    title: 'Cinema door check',
    code: `let hasTicket = true;
let age = 10;               // try 14, then 10 with comesWithAdult = false
let comesWithAdult = true;

console.log("Today's film is rated 12A.");

if (hasTicket) {
  console.log("Ticket checked.");
  if (age >= 12) {
    console.log("Enjoy the film!");
  } else if (comesWithAdult) {
    console.log("Enjoy the film with your grown-up!");
  } else {
    console.log("Sorry, under-12s need an adult for a 12A film.");
  }
} else {
  console.log("Please buy a ticket at the desk first.");
}

console.log("Next customer, please!");`,
    output: `Today's film is rated 12A.
Ticket checked.
Enjoy the film with your grown-up!
Next customer, please!`
  },
  lineByLine: [
    { code: 'if (hasTicket) {', explain: 'The **outer** decision. `hasTicket` is `true`, so JavaScript goes inside this block. If it were false, it would jump straight to the outer `else` and never look at the age.' },
    { code: '  console.log("Ticket checked.");', explain: 'An ordinary line inside the outer block. It runs for everyone with a ticket.' },
    { code: '  if (age >= 12) {', explain: 'The **inner** decision, indented one level deeper. `10 >= 12` is false, so this block is skipped.' },
    { code: '  } else if (comesWithAdult) {', explain: 'The inner chain carries on. `comesWithAdult` is true, so "Enjoy the film with your grown-up!" prints and the inner chain stops.' },
    { code: '} else {', explain: 'This `else` lines up with `if (hasTicket)`, so it belongs to the **outer** decision: it is for people with no ticket.' },
    { code: 'console.log("Next customer, please!");', explain: 'Outside both decisions, at the far left. It always runs.' }
  ],
  mistakes: [
    {
      title: 'Attaching the else to the wrong if',
      wrong: `let hasTicket = true;
let age = 13;
if (hasTicket) {
  if (age >= 15) {
    console.log("Enjoy the film!");
  }
} else {
  console.log("Too young for this film!");
}`,
      right: `let hasTicket = true;
let age = 13;
if (hasTicket) {
  if (age >= 15) {
    console.log("Enjoy the film!");
  } else {
    console.log("Too young for this film!");
  }
} else {
  console.log("Please buy a ticket first.");
}`,
      why: 'In the wrong version the `else` comes after the **outer** `}`, so it belongs to `if (hasTicket)`. A 13-year-old with a ticket gets **no message at all**, and people without a ticket are told they are too young! The "too young" else must sit inside, straight after the inner `if` block.'
    },
    {
      title: 'Messy indentation',
      wrong: `if (hasTicket) {
if (age >= 15) {
console.log("Enjoy the film!");
} else {
console.log("Too young!");
}
} else {
console.log("No ticket!");
}`,
      right: `if (hasTicket) {
  if (age >= 15) {
    console.log("Enjoy the film!");
  } else {
    console.log("Too young!");
  }
} else {
  console.log("No ticket!");
}`,
      why: 'Both versions run the same, but in the first one it is almost impossible to see which `else` belongs to which `if`, or which `}` closes which block. Bugs love to hide in messy code. Indent 2 more spaces for every level.'
    },
    {
      title: 'Nesting when && would be simpler',
      wrong: `if (hasPopcorn) {
  if (hasDrink) {
    console.log("Snacks sorted!");
  }
}`,
      right: `if (hasPopcorn && hasDrink) {
  console.log("Snacks sorted!");
}`,
      why: 'This is not a bug, because both versions do the same thing. But when there is only **one** message for "both are true" and nothing to say otherwise, `&&` is shorter, flatter and easier to read. Save nesting for when each step needs its own message.'
    }
  ],
  teacher: {
    overview: 'The key idea is **"only if you get past the first door"**: the inner `if` is not even looked at unless the outer block runs. The second idea is **readability**: indentation and matching braces show which `else` belongs to which `if`. Finally, help students judge when to nest (different messages for each failed step) and when to flatten with `&&` (one yes, one no).',
    script: [
      'Unplugged: role-play the cinema. One student is the door attendant with a script: "Ticket? If yes, then: age 12 or over? If not, adult with you?" The other student arrives with different cards (ticket / no ticket, age, adult / no adult). Swap roles.',
      'Draw the flowchart with two (then three) diamonds. Trace three customers with your finger: no ticket; ticket and age 14; ticket, age 9, no adult.',
      'Draw the "boxes inside boxes" picture. Say: "The inner if lives inside the outer box. If you never open the outer box, you never see what is inside."',
      'Open the example. Predict, run, then change `age` to 14, then `hasTicket` to `false`, then `age` to 10 with `comesWithAdult` set to `false`.',
      'Show the wrong-else mistake. Ask: "What does a 13-year-old with a ticket see?" (Nothing!) Fix it together by moving the else.',
      'Show the popcorn-and-drink example and discuss: "Would `&&` be better here? Why?"',
      'Practice questions and the mini quiz. Challengers try the full cinema ticket machine.'
    ],
    questionsToAsk: [
      'When is the inner `if` checked? (Only when the outer block runs, i.e. when the outer condition is true.)',
      'In the example, what happens to someone with no ticket? (They get the outer else message and their age is never checked.)',
      'How can you tell which `if` an `else` belongs to? (It comes straight after that `if` block\'s closing `}`; indentation makes it visible.)',
      'When would you use `&&` instead of nesting? (When you only need one result for "all true" and do not need a separate message for each failure.)'
    ],
    watchFor: [
      'An `else` placed after the wrong closing brace.',
      'Missing or extra `}`, which causes syntax errors that are hard to find without indentation.',
      'Nesting four or five levels deep when `&&` or a chain would be clearer.',
      'Expecting the inner check to run even when the outer condition was false.'
    ],
    explorerTips: 'Use real boxes: a shoebox (outer if) with a smaller box inside (inner if). You can only open the small box after opening the big one. Write nested code with coloured pens, one colour per level, so each `{` and `}` pair is easy to match. Keep to two levels.',
    challengerTips: 'Ask them to rewrite a nested example using `&&`, and then explain what is lost (the separate messages). Challenge them to find the deepest nesting they can flatten without changing the output. Set the full cinema ticket machine challenge, which mixes nesting, chains and `||`.'
  },
  explorer: {
    analogy: 'Think of **a present wrapped inside another present**. You cannot open the little present until you have unwrapped the big one first.\n\n- The **outer if** is the big wrapping paper: "Do you have a ticket?"\n- The **inner if** is the small box inside: "Are you old enough?"\n\nIf you never unwrap the big present (no ticket), you never even see the small box. That is why the inner question is only asked when the outer answer is yes.'
  },
  challenger: {
    deeper: 'Nested ifs and `&&` are closely related: `if (a) { if (b) { X } }` does exactly the same as `if (a && b) { X }`. The difference appears when you add `else` branches. With nesting you can say *why* something failed ("no ticket" versus "too young"); with `&&` you only know that *something* failed. A popular way to keep code flat is to **check the problem cases first**, each with its own message, and leave the happy path for the end. Notice how the example below needs no nesting at all.',
    code: `let hasTicket = true;
let age = 13;
let minimumAge = 15;

if (!hasTicket) {
  console.log("Please buy a ticket first.");
} else if (age < minimumAge) {
  console.log("Sorry, this film is for ages " + minimumAge + " and over.");
} else {
  console.log("Enjoy the film!");
}`,
    output: `Sorry, this film is for ages 15 and over.`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'When is the inner `if` of a nested condition checked?',
      options: ['Always, before the outer if', 'Only when the outer condition is false', 'Never', 'Only when the outer if\'s block runs'],
      answer: 3,
      hints: ['Think about the present inside a present.'],
      solution: 'The inner `if` lives inside the outer block, so it is **only checked when the outer block runs**. If the outer condition is false, the inner `if` is skipped entirely.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What will this print?',
      code: `let hasTicket = false;
let age = 16;
if (hasTicket) {
  if (age >= 15) {
    console.log("Enjoy the film!");
  } else {
    console.log("Too young for this one.");
  }
} else {
  console.log("Ticket desk is on your left.");
}`,
      answer: 'Ticket desk is on your left.',
      hints: ['Start with the outer condition. Is `hasTicket` true?'],
      solution: '`hasTicket` is false, so the whole outer block (including the age check) is skipped and the outer else prints **Ticket desk is on your left.** Being 16 does not help without a ticket!'
    },
    {
      id: 'p3', type: 'tf',
      q: 'True or false: `if (a) { if (b) { console.log("Yes"); } }` always prints the same as `if (a && b) { console.log("Yes"); }`.',
      answer: true,
      hints: ['When does each version reach the `console.log`?'],
      solution: '**True.** Both versions print "Yes" only when `a` and `b` are both true. Without any `else` branches, a nested if and an `&&` behave the same.'
    },
    {
      id: 'p4', type: 'fill',
      q: 'Fill in the blanks to complete the nested decision.',
      code: `let hasTicket = true;
let age = 9;
if (hasTicket) {
  ___ (age >= 12) {
    console.log("Seat 7B. Enjoy!");
  } ___ {
    console.log("Is a grown-up coming with you?");
  }
}`,
      blanks: [['if'], ['else']],
      output: 'Is a grown-up coming with you?',
      hints: ['The first blank starts a new decision inside the outer block.', 'The second blank is the plan B for that inner decision.'],
      solution: 'The inner decision is `if (age >= 12) { ... } else { ... }`. The ticket check passes, `9 >= 12` is false, so it prints **Is a grown-up coming with you?**'
    },
    {
      id: 'p5', type: 'error',
      q: 'A 13-year-old with a ticket wants to see a 15-rated film, but this program prints **nothing at all**. What is wrong?',
      code: `let hasTicket = true;
let age = 13;
if (hasTicket) {
  if (age >= 15) {
    console.log("Enjoy the film!");
  }
} else {
  console.log("Sorry, you are too young.");
}`,
      options: [
        '`age` must be written in quotes.',
        'You cannot put an `if` inside another `if`.',
        'The "too young" else is attached to the outer `if (hasTicket)`, so it only runs for people with no ticket. It should be the else of the inner `if`.',
        '13 is greater than 15.'
      ],
      answer: 2,
      solutionCode: `let hasTicket = true;
let age = 13;
if (hasTicket) {
  if (age >= 15) {
    console.log("Enjoy the film!");
  } else {
    console.log("Sorry, you are too young.");
  }
} else {
  console.log("Please buy a ticket first.");
}`,
      output: 'Sorry, you are too young.',
      hints: ['Which closing brace does the `else` come straight after?', 'Who is the "too young" message really meant for?'],
      solution: 'The `else` comes after the **outer** block\'s `}`, so it belongs to `if (hasTicket)`. Move it inside so it is the else of `if (age >= 15)`, and give the outer else its own "buy a ticket" message. The fixed code prints **Sorry, you are too young.**'
    },
    {
      id: 'p6', type: 'code',
      q: '**Snack counter.** Using the starter values, write a nested decision:\n- If the customer `hasMoney`: print `One popcorn coming up!` if `popcornLeft` is more than 0, otherwise `Sorry, popcorn is sold out.`\n- If they do not have money: print `Come back with some coins.`',
      starter: `let hasMoney = true;
let popcornLeft = 0;

// Your nested if/else goes here
`,
      solutionCode: `let hasMoney = true;
let popcornLeft = 0;

if (hasMoney) {
  if (popcornLeft > 0) {
    console.log("One popcorn coming up!");
  } else {
    console.log("Sorry, popcorn is sold out.");
  }
} else {
  console.log("Come back with some coins.");
}`,
      check: { output: 'Sorry, popcorn is sold out.' },
      hints: ['The outer question is about money. The inner question is about popcorn.', 'Indent the inner if/else 2 spaces more than the outer one.'],
      solution: 'The customer has money, so we go into the outer block. `0 > 0` is false, so the inner else prints **Sorry, popcorn is sold out.** Change `hasMoney` to `false` and the popcorn is never even checked.'
    },
    {
      id: 'p7', type: 'predict', track: 'explorer',
      q: 'What does this print?',
      code: `let doorOpen = true;
let seatsLeft = 5;
if (doorOpen) {
  if (seatsLeft > 0) {
    console.log("Come on in!");
  }
}`,
      options: ['Come on in!', 'Nothing is printed', 'doorOpen', 'An error'],
      answer: 0,
      hints: ['Is the door open? If so, are there any seats left?'],
      solution: 'The door is open (outer is true) and `5 > 0` (inner is true), so it prints **Come on in!**'
    },
    {
      id: 'p8', type: 'tf', track: 'explorer',
      q: 'True or false: if the outer condition is false, JavaScript still checks the inner `if`.',
      answer: false,
      hints: ['Can you open the little present without unwrapping the big one?'],
      solution: '**False.** The inner `if` is inside the outer block. When the outer condition is false, the whole block, including the inner `if`, is skipped.'
    },
    {
      id: 'p9', type: 'predict', track: 'challenger',
      q: 'Three levels deep! Trace the price carefully. What is printed?',
      code: `let isOpen = true;
let age = 15;
let hasStudentCard = false;
let price = 10;

if (isOpen) {
  if (age < 16) {
    price = price - 3;
    if (hasStudentCard) {
      price = price - 2;
    }
  } else {
    if (hasStudentCard) {
      price = price - 4;
    }
  }
  console.log("Price: " + price + " coins");
} else {
  console.log("Closed");
}`,
      answer: 'Price: 7 coins',
      hints: ['The cinema is open, so go into the outer block.', '15 is under 16. Which lines inside that block run? Is there a student card?'],
      solution: 'Open → go in. `15 < 16` is true, so `price` becomes 10 − 3 = 7. No student card, so no further discount. The else block for 16+ is skipped. The `console.log` is inside the outer block, so it prints **Price: 7 coins**.'
    },
    {
      id: 'p10', type: 'open', track: 'challenger',
      q: 'When should you nest `if` statements, and when should you combine conditions with `&&`? Give one cinema example of each.',
      hints: ['Think about how many different messages you need.', 'What does `&&` tell you when it is false? What does it not tell you?'],
      solution: 'Use **`&&`** when you only care whether everything is true, with one result for yes and (maybe) one for no. Example: `if (hasPopcorn && hasDrink) { console.log("Snacks sorted!"); }`. Use **nesting** when each step needs its own response, or the second question only makes sense after the first. Example: check `hasTicket` first ("Please buy a ticket"), then *inside* check the age ("Too young for this film"). `&&` cannot tell the customer *which* check failed; nesting can.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Cinema ticket machine.** Using the starter values, first print `Rating: ` followed by the film rating. Then:\n- No ticket → `Please buy a ticket first.`\n- Ticket and rating `"U"` → `Enjoy the film!`\n- Ticket and rating `"12A"` → if the customer is 12 or over **or** comes with an adult: `Enjoy the film!`, otherwise `Sorry, you need an adult with you.`\n- Ticket and rating `"15"` → if the customer is 15 or over: `Enjoy the film!`, otherwise `Sorry, this film is for ages 15 and over.` (An adult does not help here!)\n- Ticket and any other rating → `Unknown rating.`',
    starter: `let hasTicket = true;
let filmRating = "15";   // "U", "12A" or "15"
let age = 13;
let comesWithAdult = true;

// Your code here
`,
    solutionCode: `let hasTicket = true;
let filmRating = "15";
let age = 13;
let comesWithAdult = true;

console.log("Rating: " + filmRating);

if (hasTicket) {
  if (filmRating === "U") {
    console.log("Enjoy the film!");
  } else if (filmRating === "12A") {
    if (age >= 12 || comesWithAdult) {
      console.log("Enjoy the film!");
    } else {
      console.log("Sorry, you need an adult with you.");
    }
  } else if (filmRating === "15") {
    if (age >= 15) {
      console.log("Enjoy the film!");
    } else {
      console.log("Sorry, this film is for ages 15 and over.");
    }
  } else {
    console.log("Unknown rating.");
  }
} else {
  console.log("Please buy a ticket first.");
}`,
    check: { output: 'Rating: 15\nSorry, this film is for ages 15 and over.' },
    hints: [
      'The outer decision is about the ticket. Inside it, use an else-if chain on `filmRating`.',
      'Inside the "12A" and "15" branches you need one more if/else for the age.',
      'For 12A, either reason is enough, so use `||`. Remember the rating is text, so compare with `"15"` in quotes.'
    ],
    solution: 'The outer `if (hasTicket)` passes. The rating chain skips `"U"` and `"12A"` and matches `"15"`. Inside, `13 >= 15` is false, so it prints **Sorry, this film is for ages 15 and over.** Coming with an adult does not matter for a 15 film. Test it: rating `"12A"` with age 9 and an adult → "Enjoy the film!"; `hasTicket = false` → "Please buy a ticket first."'
  },
  quiz: [
    {
      q: 'What is a nested condition?',
      options: ['An if statement inside another if or else block', 'Two if statements on the same line', 'An if without curly braces', 'A condition with lots of brackets'],
      answer: 0,
      hint: 'Think "boxes inside boxes".',
      explain: 'Nesting means putting an `if` inside the code block of another `if` or `else`.'
    },
    {
      q: 'What does this print?',
      code: 'let hasTicket = true;\nlet age = 8;\nif (hasTicket) {\n  if (age >= 12) {\n    console.log("A");\n  } else {\n    console.log("B");\n  }\n} else {\n  console.log("C");\n}',
      options: ['A', 'C', 'B', 'A and B'],
      answer: 2,
      hint: 'The ticket check passes. Then is 8 at least 12?',
      explain: 'The outer condition is true, and `8 >= 12` is false, so the inner else prints "B".'
    },
    {
      q: 'Which line does the same job as `if (isOpen) { if (hasSeat) { console.log("Sit down"); } }`?',
      options: ['if (isOpen || hasSeat) { console.log("Sit down"); }', 'if (isOpen && hasSeat) { console.log("Sit down"); }', 'if (!isOpen) { console.log("Sit down"); }', 'if (isOpen) { console.log("Sit down"); }'],
      answer: 1,
      hint: 'Both conditions have to be true to reach the message.',
      explain: 'The nested version only prints when both are true, which is exactly what `&&` checks.'
    },
    {
      q: 'Why do we indent nested code?',
      options: ['JavaScript crashes without it', 'It makes the program run faster', 'It changes which else belongs to which if', 'It shows humans which code belongs inside which block'],
      answer: 3,
      hint: 'Does JavaScript itself care about spaces?',
      explain: 'JavaScript ignores indentation (braces decide the structure), but indentation makes the structure visible to humans and helps them spot bugs.'
    },
    {
      q: 'If the outer condition is false, what happens to the inner if?',
      options: ['It runs twice', 'It is checked anyway', 'It is skipped and never checked', 'It causes an error'],
      answer: 2,
      hint: 'The inner if lives inside the outer block.',
      explain: 'When the outer condition is false, the whole outer block is skipped, including the inner if.'
    }
  ],
  flashcards: [
    { front: 'What is a nested condition?', back: 'An `if` inside the code block of another `if` or `else`.' },
    { front: 'When is the inner `if` checked?', back: 'Only when the outer block runs.' },
    { front: 'Nested `if (a) { if (b) {...} }` is the same as…?', back: '`if (a && b) {...}` (as long as there are no else branches).' },
    { front: 'When is nesting better than `&&`?', back: 'When each failed check needs its own message or action.' },
    { front: 'How much do you indent each nesting level?', back: '2 more spaces, with each `}` lined up under the line that opened it.' }
  ],
  summary: [
    'A **nested condition** is an `if` inside another `if` or `else` block.',
    'The inner `if` is only checked when the outer block runs: it is a door behind a door.',
    'Indent 2 more spaces for each level so you can see which `else` belongs to which `if`.',
    'Nest when each step needs its own message; combine with `&&` when one yes/no answer is enough.',
    'Keep nesting shallow (two or three levels). Flatter code is more readable.'
  ]
});
