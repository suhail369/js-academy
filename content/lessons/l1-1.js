JSA.lesson({
  id: 'l1-1',
  title: 'What is Programming?',
  objectives: [
    'Explain that a computer only does exactly what its instructions tell it to do.',
    'Describe a program as a list of precise instructions that run in order, one after another.',
    'Explain what an algorithm is and give an everyday example of one.',
    'Explain what a bug is, and spot bugs caused by wrong order, missing steps or vague instructions.'
  ],
  explanation: [
    'Computers are amazing at following instructions. They work incredibly fast and they never get bored. But they **cannot think for themselves**. A computer does exactly what it is told — nothing more, nothing less — even if what it is told is silly.',
    'A **program** is a list of instructions written for a computer. Writing those instructions is called **programming** (people also call it **coding**). Every game, app and website you have ever used is a program that somebody wrote.',
    'The instructions in a program run in **sequence**: one after another, from the top to the bottom. The order really matters. Put your shoes on before your socks and you get a very different result from socks first, then shoes!',
    'Instructions must also be **precise** (exact). A friend can guess what you mean if you say "make me a sandwich". A computer cannot guess. Which bread? How many slices? What goes on it? Precise instructions leave nothing to guess.',
    'A step-by-step plan for solving a problem is called an **algorithm**. A recipe is an algorithm. Directions to a friend\'s house are an algorithm. The steps for tying your shoelaces are an algorithm. Programmers usually work out the algorithm first, then turn it into code.',
    'When a program does something wrong, the mistake is called a **bug**. Finding and fixing bugs is called **debugging**. Every programmer writes bugs — even experts who have coded for 30 years. Fixing them is a normal part of the job, not a sign that you are bad at it.',
    'In this course you will write instructions in a language called **JavaScript**. In this lesson you will see the instruction `console.log("…")`. For now, read it as **"show this message"**: it makes the computer display the text inside the quotes. You will learn exactly how it works in lessons 1.7 and 1.8.'
  ],
  keyTerms: [
    { term: 'program', meaning: 'A list of instructions that tells a computer exactly what to do.' },
    { term: 'programming (coding)', meaning: 'Writing instructions for a computer to follow.' },
    { term: 'instruction', meaning: 'One single step that tells the computer to do one thing.' },
    { term: 'sequence', meaning: 'The order in which instructions run: one after another, from top to bottom.' },
    { term: 'algorithm', meaning: 'A step-by-step plan for solving a problem or doing a task, like a recipe.' },
    { term: 'bug', meaning: 'A mistake in a program that makes it do the wrong thing (or stop working).' },
    { term: 'debugging', meaning: 'Finding and fixing bugs.' }
  ],
  realLife: {
    emoji: '🥪',
    title: 'The robot sandwich',
    text: 'Imagine a robot that has never seen food before. You say: **"Put jam on the bread."** The robot picks up the whole unopened jam jar and places it on top of the whole loaf, still in its bag. Job done — that *is* jam on bread! The robot is not being naughty. It simply did exactly what you said. To get a real sandwich you must be precise: "Open the bread bag. Take out two slices. Lay them on the plate. Unscrew the jam lid…" Writing a program feels exactly like this: you are giving instructions to a very fast, very literal robot.'
  },
  visual: [
    {
      type: 'flow',
      caption: 'An algorithm for making toast. Each box is one instruction, and the arrows show the order.',
      nodes: [
        { kind: 'start', text: 'Start: I want toast' },
        { kind: 'process', text: 'Take one slice of bread out of the bag' },
        { kind: 'process', text: 'Put the bread in the toaster' },
        { kind: 'process', text: 'Push the lever down' },
        { kind: 'process', text: 'Wait until the toast pops up' },
        { kind: 'process', text: 'Put the toast on a plate and spread butter on it' },
        { kind: 'end', text: 'End: toast is ready to eat' }
      ]
    },
    {
      type: 'compare',
      caption: 'Vague instructions make the computer guess. Precise instructions do not.',
      columns: [
        { title: 'Vague (computer gets confused)', emoji: '🤷', points: ['"Make toast."', '"Put some butter on."', '"Wait a bit."'] },
        { title: 'Precise (computer knows exactly what to do)', emoji: '🎯', points: ['"Put one slice of bread in the toaster and push the lever down."', '"Spread one knife-scoop of butter on the top side."', '"Wait until the toast pops up."'] }
      ]
    }
  ],
  syntax: {
    code: 'console.log("Step 1: Do this first");\nconsole.log("Step 2: Then do this");\nconsole.log("Step 3: Finally, do this");',
    notes: [
      'Each line is **one instruction**. The computer runs them in order, from the top line to the bottom line.',
      '`console.log(…)` means **"show this message"**. The message goes inside the brackets, wrapped in double quotes.',
      'Each instruction ends with a semicolon `;` — a bit like a full stop at the end of a sentence.',
      'Do not worry about typing this yet. Today is about *reading* programs and thinking like a programmer.'
    ]
  },
  example: {
    title: 'Teaching a robot to make toast',
    code: `console.log("Robot Chef: starting the toast program");
console.log("Step 1: Take one slice of bread out of the bag");
console.log("Step 2: Put the bread in the toaster");
console.log("Step 3: Push the lever down");
console.log("Step 4: Wait until the toast pops up");
console.log("Step 5: Put the toast on a plate");
console.log("Step 6: Spread butter on the top side");
console.log("Toast complete!");`,
    output: `Robot Chef: starting the toast program
Step 1: Take one slice of bread out of the bag
Step 2: Put the bread in the toaster
Step 3: Push the lever down
Step 4: Wait until the toast pops up
Step 5: Put the toast on a plate
Step 6: Spread butter on the top side
Toast complete!`
  },
  lineByLine: [
    { code: 'console.log("Robot Chef: starting the toast program");', explain: 'The very first instruction. The computer shows the message inside the quotes. Because it is the **top** line, it runs first.' },
    { code: 'console.log("Step 1: Take one slice of bread out of the bag");', explain: 'Notice how **precise** this is: *one* slice, *out of the bag*. If we only said "get bread", a literal robot might grab the whole loaf.' },
    { code: 'console.log("Step 2: Put the bread in the toaster");', explain: 'This must come **after** step 1. You cannot put bread in the toaster until you have taken it out of the bag. Order matters!' },
    { code: 'console.log("Step 4: Wait until the toast pops up");', explain: 'A step people often forget to say out loud, because humans just *know* it. A computer knows nothing unless we tell it.' },
    { code: 'console.log("Step 6: Spread butter on the top side");', explain: 'Butter comes **after** toasting. If this line were moved to the top, the program would still run — but our robot would put buttery bread in the toaster. Messy! That would be a **bug**.' },
    { code: 'console.log("Toast complete!");', explain: 'The last line runs last. When there are no more instructions, the program is finished.' }
  ],
  mistakes: [
    {
      title: 'Putting the steps in the wrong order',
      wrong: `console.log("Spread butter on the bread");
console.log("Put the bread in the toaster");`,
      right: `console.log("Put the bread in the toaster");
console.log("Spread butter on the bread");`,
      why: 'The computer will happily follow the wrong order — it does not know that buttering first is silly. It always runs instructions from top to bottom, so **you** must put them in the right sequence.'
    },
    {
      title: 'Being too vague',
      wrong: `console.log("Make toast");`,
      right: `console.log("Put one slice of bread in the toaster");
console.log("Push the lever down");
console.log("Wait until the toast pops up");`,
      why: '"Make toast" hides lots of little steps. A human fills in the gaps; a computer cannot. Break big jobs into small, exact steps.'
    },
    {
      title: 'Forgetting a step',
      wrong: `console.log("Put the bread in the toaster");
console.log("Spread butter on the toast");`,
      right: `console.log("Put the bread in the toaster");
console.log("Push the lever down");
console.log("Wait until the toast pops up");
console.log("Spread butter on the toast");`,
      why: 'Without "push the lever down", the toaster never switches on, so the robot butters cold bread. A missing step is one of the most common bugs. Read your steps slowly and ask: "Could a robot really do this with only these instructions?"'
    }
  ],
  teacher: {
    overview: 'This lesson is about **thinking like a programmer** before typing any code. The big "aha": a computer is a super-fast but completely literal instruction-follower, so instructions must be **precise** and in the **right order**. If they leave understanding *algorithm* (a step-by-step plan) and *bug* (a mistake in the instructions), the lesson is a success.',
    script: [
      'Before the lesson, put a loaf of bread (in its bag), a jar of jam, a blunt knife and a plate on the table. Paper cut-outs work fine too.',
      'Say: "Today I am a robot. I will do EXACTLY what you tell me — nothing more. Your job is to tell me how to make a jam sandwich."',
      'Follow every instruction literally. "Put jam on the bread" → place the closed jar on the closed bag. "Open the bread" → struggle with the whole bag. Keep it funny and let them laugh.',
      'After a few tries, stop and ask: "Why did the robot keep getting it wrong?" Steer them to: the instructions were **vague**, **out of order** or **missing steps**.',
      'Say: "A list of precise steps like this is called an **algorithm**. When we write an algorithm in a language a computer understands, we have a **program**. And a mistake in the steps is a **bug**."',
      'Show the toast flowchart (visual). Ask them to point at each step and say what would go wrong if it were missing.',
      'Open the example in the playground and press Run for them. Say: "`console.log` means *show this message*. The computer runs every line from top to bottom." Then swap two lines and run it again so they see the order change.',
      'Let them work through the practice questions. Finish with the mini quiz and ask each student to define "algorithm" and "bug" in one sentence.'
    ],
    questionsToAsk: [
      'What does a computer do if your instructions are in the wrong order? (It follows them in that wrong order anyway — it does not notice the mistake.)',
      'What is an algorithm? (A step-by-step plan for doing a task, like a recipe.)',
      'Can you give an example of an algorithm from your own day? (Any clear routine: brushing teeth, packing a school bag, a recipe, directions.)',
      'What is a bug? (A mistake in a program that makes it do the wrong thing.)',
      'Why can a friend understand "make me a sandwich" but a computer cannot? (A friend uses common sense to fill in the gaps; a computer only follows exact instructions.)'
    ],
    watchFor: [
      'Thinking the computer is "clever" and will work out what they meant. Keep repeating: "It only does what you say."',
      'Believing bugs mean they are bad at coding. Stress that every programmer writes bugs every day.',
      'Rushing to type code. In this lesson, the thinking and the order of steps matter more than the typing.'
    ],
    explorerTips: 'Do the robot sandwich activity slowly and more than once — let them swap roles so they can be the robot too. Use physical cards with one step written on each and let them shuffle and re-order them on the table before looking at any code. Focus on just two ideas: order and precision.',
    challengerTips: 'Ask them to write the toast algorithm with as many steps as possible, then the fewest steps a robot could still follow. Introduce the idea that there can be several correct algorithms for one job, and some are faster than others (the challenger practice question). Mention the three building blocks of all algorithms: sequence, selection and repetition.'
  },
  explorer: {
    analogy: 'Think of a **LEGO instruction booklet**. Every page shows one small, exact step, with a picture of precisely which brick goes where.\n\n- The booklet is the **algorithm**.\n- Each page is one **instruction**.\n- The page numbers are the **sequence** — you build page 1, then page 2, then page 3.\n- Skip page 4 and the spaceship\'s wing falls off. That is a **bug**!\n\nA computer program is the same: small, exact steps, done in order.'
  },
  challenger: {
    deeper: 'Every algorithm ever written is built from just three building blocks:\n\n- **Sequence** — doing steps in order (this lesson).\n- **Selection** — choosing what to do, e.g. "*if* the toast is burnt, make another slice" (Level 3).\n- **Repetition** — repeating steps, e.g. "*keep* waiting *until* it pops up" (Level 4).\n\nThere is often more than one correct algorithm for the same job, and some are much faster. Programmers care about finding algorithms that are correct **and** efficient. Right now you only have sequence, so a countdown has to be written out line by line. In Level 4 you will learn loops, which repeat steps for you.',
    code: `console.log("Rocket launch algorithm");
console.log(3);
console.log(2);
console.log(1);
console.log("Lift off!");`,
    output: `Rocket launch algorithm
3
2
1
Lift off!`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'What is a **program**?',
      options: [
        'A computer that can think for itself',
        'A list of precise instructions that tells a computer what to do',
        'Any website with pictures on it',
        'A type of keyboard'
      ],
      answer: 1,
      hints: ['Think about the robot chef. What did we give it?'],
      solution: 'A program is **a list of precise instructions** for a computer. Computers cannot think for themselves — they follow the program exactly.'
    },
    {
      id: 'p2', type: 'tf',
      q: 'True or false: if your instructions are a bit vague, the computer will guess what you meant.',
      answer: false,
      hints: ['Remember what the robot did with "put jam on the bread".'],
      solution: '**False.** Computers never guess. They follow the instructions exactly as written, which is why programmers must be precise.'
    },
    {
      id: 'p3', type: 'predict',
      q: 'Read this program carefully. What will it show, and in what order?',
      code: `console.log("Wake up");
console.log("Get out of bed");
console.log("Open the curtains");`,
      answer: 'Wake up\nGet out of bed\nOpen the curtains',
      hints: ['The computer starts at the top line.', 'Each `console.log` shows one line of text, without the quotes.'],
      solution: 'The computer runs the lines **from top to bottom**, so it shows `Wake up`, then `Get out of bed`, then `Open the curtains` — each on its own line. The quotes are not shown; they only mark where the text starts and ends.'
    },
    {
      id: 'p4', type: 'mcq',
      q: 'Which of these is the best description of an **algorithm**?',
      options: [
        'A mistake in a program',
        'A very fast computer',
        'A step-by-step plan for doing a task',
        'A message shown on the screen'
      ],
      answer: 2,
      hints: ['A recipe is a good example of one.'],
      solution: 'An algorithm is **a step-by-step plan for doing a task**. Recipes, directions and LEGO instructions are all algorithms. A mistake in a program is a *bug*, not an algorithm.'
    },
    {
      id: 'p5', type: 'fill',
      q: 'Fill in the missing word so this instruction shows the message `Step 1: Wake up`.',
      code: `console.___("Step 1: Wake up");`,
      blanks: [['log']],
      output: 'Step 1: Wake up',
      hints: ['Look at the example program. Every line starts with the same two words joined by a dot.'],
      solution: 'The instruction is `console.log("Step 1: Wake up");`. `console.log` means "show this message".'
    },
    {
      id: 'p6', type: 'error',
      q: 'This program is meant to tell a robot how to get dressed for school. It runs without any error message, but it still has a **bug**. What is wrong?',
      code: `console.log("Put on your shoes");
console.log("Put on your socks");
console.log("Tie your shoelaces");`,
      options: [
        'The text needs to be in capital letters.',
        'There are too many steps — robots can only follow two.',
        'The first two steps are in the wrong order: socks must go on before shoes.',
        'The word `console` is spelled wrongly.'
      ],
      answer: 2,
      solutionCode: `console.log("Put on your socks");
console.log("Put on your shoes");
console.log("Tie your shoelaces");`,
      output: 'Put on your socks\nPut on your shoes\nTie your shoelaces',
      hints: ['Imagine actually doing these three steps in this exact order.', 'Could you put socks on over your shoes?'],
      solution: 'The bug is the **order**. The robot would put on shoes first and then try to pull socks on over them! Swapping the first two lines fixes it. A program can run without any error message and still be wrong — that is still a bug.'
    },
    {
      id: 'p7', type: 'open',
      q: 'Write a precise algorithm (at least 5 numbered steps) that a robot could follow to **feed a pet goldfish**. Imagine the robot knows nothing!',
      hints: ['Where is the fish food kept? Does the tub need opening?', 'How much food? What happens to the lid afterwards?'],
      solution: 'A good answer is precise and in a sensible order, for example:\n1. Walk to the shelf next to the fish tank.\n2. Pick up the tub of fish flakes.\n3. Unscrew the lid of the tub.\n4. Take one small pinch of flakes between your finger and thumb.\n5. Sprinkle the pinch onto the surface of the water.\n6. Screw the lid back on.\n7. Put the tub back on the shelf.\nCheck your own answer: could a robot that knows *nothing* follow it? Did you say *how much* food? Did you remember to open and close the tub?'
    },
    {
      id: 'p8', type: 'mcq', track: 'explorer',
      q: 'A robot is planting a seed. Which order of steps is correct?',
      options: [
        'Drop the seed in the hole → Fill the pot with soil → Make a hole in the soil',
        'Fill the pot with soil → Make a hole in the soil → Drop the seed in the hole',
        'Make a hole in the soil → Drop the seed in the hole → Fill the pot with soil',
        'Drop the seed in the hole → Make a hole in the soil → Fill the pot with soil'
      ],
      answer: 1,
      hints: ['You cannot make a hole in soil that is not there yet.'],
      solution: 'First **fill the pot with soil**, then **make a hole**, then **drop the seed in**. Each step needs the step before it to be done first — that is why sequence matters.'
    },
    {
      id: 'p9', type: 'code', track: 'explorer',
      q: 'The robot dancer knows the first move. Add a **second** line so the program shows `Clap your hands` and then `Stamp your feet`.',
      starter: 'console.log("Clap your hands");\n',
      solutionCode: `console.log("Clap your hands");
console.log("Stamp your feet");`,
      check: { output: 'Clap your hands\nStamp your feet' },
      hints: ['Copy the first line exactly, then change only the words inside the quotes.', 'Keep the quotes, the brackets and the semicolon.'],
      solution: 'Add `console.log("Stamp your feet");` underneath the first line. Because it is lower down, it runs second.'
    },
    {
      id: 'p10', type: 'open', track: 'challenger',
      q: 'Your teacher has a class list of 30 names in **alphabetical order**. Describe **two different algorithms** for finding the name "Priya" on the list. Which one is faster, and why?',
      hints: ['One way is to start at the top and check every name.', 'Because the list is in alphabetical order, could you jump to the middle first?'],
      solution: '**Algorithm 1 (check every name):** start at the first name and check each one in turn until you find Priya. It works, but you might check almost all 30 names.\n**Algorithm 2 (jump and halve):** because the list is alphabetical, jump to the middle name. If Priya comes *later* in the alphabet, ignore the first half; if *earlier*, ignore the second half. Repeat with the half that is left. You find her in about 5 checks.\nAlgorithm 2 is faster because each check throws away half of the names. Both algorithms are *correct*, but one is more **efficient**. Programmers call this second idea *binary search*.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Rocket launch mix-up!** The steps of a rocket launch got jumbled:\n\n- Fire the engines\n- Climb in through the hatch\n- Lift off into space!\n- Walk to the rocket\n- Count down from 10\n- Close the hatch behind you\n\nSafety rule: the hatch must be closed **before** the countdown starts.\n\nWrite a program that shows the six steps in the **correct order**, each starting with its step number, like `1. Walk to the rocket`.',
    starter: 'console.log("1. Walk to the rocket");\n',
    solutionCode: `console.log("1. Walk to the rocket");
console.log("2. Climb in through the hatch");
console.log("3. Close the hatch behind you");
console.log("4. Count down from 10");
console.log("5. Fire the engines");
console.log("6. Lift off into space!");`,
    check: { output: '1. Walk to the rocket\n2. Climb in through the hatch\n3. Close the hatch behind you\n4. Count down from 10\n5. Fire the engines\n6. Lift off into space!' },
    hints: [
      'For each step, ask: "What must already have happened before I can do this?"',
      'You cannot close the hatch until you are inside. You cannot lift off until the engines are firing.',
      'Write one `console.log` per step. Copy the words exactly, including the full stop after the number.'
    ],
    solution: 'Each step depends on the one before: walk to the rocket → climb in → close the hatch → count down (the safety rule says the hatch is closed first) → fire the engines → lift off. Six `console.log` lines in that order give the right output. Working out the order *before* typing is exactly what programmers do when they design an algorithm.'
  },
  quiz: [
    {
      q: 'What does a computer do with the instructions in a program?',
      options: ['Ignores the ones it does not like', 'Follows them exactly, in order', 'Guesses what you really meant', 'Runs them in a random order'],
      answer: 1,
      hint: 'Think about the literal robot.',
      explain: 'A computer follows instructions **exactly** and **in order**, from top to bottom. It never guesses.'
    },
    {
      q: 'Which of these is an algorithm?',
      options: ['A broken laptop', 'A loud noise', 'A pencil', 'A recipe for pancakes'],
      answer: 3,
      hint: 'Which one is a step-by-step plan?',
      explain: 'A recipe is a step-by-step plan for making something, so it is an algorithm.'
    },
    {
      q: 'What is a **bug**?',
      options: ['A mistake in a program', 'A very small computer', 'The first line of a program', 'A fast algorithm'],
      answer: 0,
      hint: 'Debugging means finding and fixing these.',
      explain: 'A bug is a mistake in a program that makes it do the wrong thing. Every programmer writes them and fixes them.'
    },
    {
      q: 'What is shown **first** when this program runs?',
      code: `console.log("Brush hair");
console.log("Wash face");
console.log("Eat breakfast");`,
      options: ['Eat breakfast', 'Wash face', 'Brush hair', 'All three at exactly the same time'],
      answer: 2,
      hint: 'Where does the computer start reading?',
      explain: 'Programs run from the top line down, so `Brush hair` is shown first.'
    },
    {
      q: 'Why must instructions for a computer be precise?',
      options: ['Because computers like long words', 'Because a computer cannot fill in missing details with common sense', 'Because precise programs use less electricity', 'They do not need to be precise'],
      answer: 1,
      hint: 'Remember the robot and the jam jar.',
      explain: 'A computer has no common sense. If a detail is missing or vague, it cannot work out what you meant, so every step must be exact.'
    }
  ],
  flashcards: [
    { front: 'What is a program?', back: 'A list of precise instructions that tells a computer exactly what to do.' },
    { front: 'What is an algorithm?', back: 'A step-by-step plan for doing a task — like a recipe.' },
    { front: 'What is a bug?', back: 'A mistake in a program. Finding and fixing bugs is called debugging.' },
    { front: 'In what order does a computer run instructions?', back: 'In sequence: one after another, from top to bottom.' }
  ],
  summary: [
    'A **program** is a list of instructions. Computers follow them **exactly** — they cannot guess.',
    'Instructions run in **sequence**, top to bottom, so the **order** matters.',
    'Instructions must be **precise**: break big jobs into small, exact steps.',
    'An **algorithm** is a step-by-step plan. Programmers design the algorithm, then write it as code.',
    'A **bug** is a mistake in a program. Every programmer makes them — **debugging** is part of the job.'
  ]
});
