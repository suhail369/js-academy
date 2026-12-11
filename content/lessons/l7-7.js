JSA.lesson({
  id: 'l7-7',
  title: 'Nested Objects',
  objectives: [
    'Store objects inside objects, arrays inside objects, and objects inside arrays.',
    'Read deep values with chained access, like `school.monday[0].teacher`.',
    'Change and add to nested data, for example with `push`.',
    'Loop through an array of objects with `for...of`.'
  ],
  explanation: [
    'Real information comes in layers. A school has an address, and the address has a street and a town. A school day has a list of lessons, and each lesson has a time, a subject and a teacher. To store layers like this, we put objects and arrays **inside** other objects and arrays. This is called **nesting** — like boxes inside boxes, or folders inside folders.',
    '**An object inside an object**: `address: { street: "12 Oak Lane", town: "Brookfield" }`. To read the town, use **two dots**: `school.address.town`. Each dot takes you **one level deeper**.',
    '**An array inside an object**: `clubs: ["Chess", "Coding", "Choir"]`. Reach the array with a dot, then use an index: `school.clubs[1]` gives `"Coding"`.',
    '**An array of objects**: a list where **every item is an object**. `monday: [ { subject: "Maths", … }, { subject: "Science", … } ]`. This is the most common shape of data in real programs — a list of players, a list of products, a list of messages.',
    '**Chained access.** Read `school.monday[0].teacher` one step at a time, from left to right:\n- `school` → the whole school object\n- `.monday` → the array of Monday lessons\n- `[0]` → the first lesson object\n- `.teacher` → that lesson\'s teacher: `"Mr Osei"`',
    '**Changing nested data** works the same way: walk to the right place, then assign. `school.monday[2].room = "C7";` changes one room. `school.clubs.push("Drama");` adds to the nested array.',
    '**Looping through an array of objects** with `for...of` gives you **one whole object** each time round: `for (const lesson of school.monday) { console.log(lesson.subject); }`.',
    '**Careful with the chain!** If one link does not exist, you get `undefined`. Trying to go one step *further* from `undefined` is an **error**: *Cannot read properties of undefined*. So a typo in the middle of a chain usually crashes the program.'
  ],
  keyTerms: [
    { term: 'nested', meaning: 'Placed inside something of the same kind — like an object inside an object.' },
    { term: 'nested object', meaning: 'An object stored as a property value inside another object.' },
    { term: 'array of objects', meaning: 'An array where every item is an object, usually all with the same keys.' },
    { term: 'chained access', meaning: 'Using several dots and brackets in a row to reach a deep value: `school.monday[0].teacher`.' },
    { term: 'level', meaning: 'How deep inside the nesting a value is. Each dot or index moves you one level deeper.' }
  ],
  realLife: {
    emoji: '🏫',
    title: 'A school information pack',
    text: 'A school\'s information pack is a big folder. Inside it there is an **address page**, a **list of clubs**, and a **timetable**. The timetable has one sheet per day, and each day has several **lesson rows** — each with a time, subject, teacher and room. To find "Monday\'s first teacher", you open the folder → go to the timetable → find Monday → look at the first row → read the teacher. That path of steps is exactly what `school.monday[0].teacher` describes.'
  },
  visual: [
    {
      type: 'nest',
      caption: 'The school object: boxes inside boxes.',
      root: {
        label: 'school (object)',
        items: ['name: "Hilltop Academy"'],
        children: [
          { label: 'address (object)', items: ['street: "12 Oak Lane"', 'town: "Brookfield"'] },
          { label: 'clubs (array)', items: ['[0] "Chess"', '[1] "Coding"', '[2] "Choir"'] },
          {
            label: 'monday (array of objects)',
            children: [
              { label: '[0] (object)', items: ['time: "9:00"', 'subject: "Maths"', 'teacher: "Mr Osei"', 'room: "A2"'] },
              { label: '[1] (object)', items: ['time: "10:00"', 'subject: "Science"', 'teacher: "Dr Patel"', 'room: "Lab 1"'] },
              { label: '[2] (object)', items: ['time: "11:30"', 'subject: "Art"', 'teacher: "Ms Rossi"', 'room: "C5"'] }
            ]
          }
        ]
      }
    },
    {
      type: 'steps',
      caption: 'Reading school.monday[0].teacher one step at a time',
      items: [
        { title: 'school', text: 'Start with the whole school object.' },
        { title: '.monday', text: 'Go into the `monday` property — an **array** of lesson objects.' },
        { title: '[0]', text: 'Take the **first** item of that array — one lesson **object**.' },
        { title: '.teacher', text: 'Read that lesson\'s `teacher` property: **"Mr Osei"**.' }
      ]
    }
  ],
  syntax: {
    code: `obj.inner.key          // object inside an object
obj.list[0]            // array inside an object
list[0].key            // object inside an array
obj.list[0].key        // array of objects inside an object

obj.list[0].key = newValue;   // change a nested value
obj.list.push(newItem);       // add to a nested array

for (const item of obj.list) {  // loop over an array of objects
  console.log(item.key);
}`,
    notes: [
      'Each `.key` or `[index]` moves you **one level deeper**.',
      'Read chains from **left to right**, one step at a time.',
      'In an array of objects, `for...of` gives you one whole object each time round.',
      'If a link in the chain is `undefined`, going further causes an error.'
    ]
  },
  example: {
    title: 'Hilltop Academy\'s Monday',
    code: `const school = {
  name: "Hilltop Academy",
  address: { street: "12 Oak Lane", town: "Brookfield" },
  clubs: ["Chess", "Coding", "Choir"],
  monday: [
    { time: "9:00", subject: "Maths", teacher: "Mr Osei", room: "A2" },
    { time: "10:00", subject: "Science", teacher: "Dr Patel", room: "Lab 1" },
    { time: "11:30", subject: "Art", teacher: "Ms Rossi", room: "C5" }
  ]
};

console.log(school.address.town);
console.log(school.clubs[1]);
console.log(school.monday[0].teacher);
console.log(school.monday[1]);

school.monday[2].room = "C7";
school.clubs.push("Drama");

for (const lesson of school.monday) {
  console.log(lesson.time + " " + lesson.subject + " in " + lesson.room);
}
console.log(school.clubs.length + " clubs: " + school.clubs.join(", "));`,
    output: `Brookfield
Coding
Mr Osei
{ time: "10:00", subject: "Science", teacher: "Dr Patel", room: "Lab 1" }
9:00 Maths in A2
10:00 Science in Lab 1
11:30 Art in C7
4 clubs: Chess, Coding, Choir, Drama`
  },
  lineByLine: [
    { code: '  address: { street: "12 Oak Lane", town: "Brookfield" },', explain: 'An **object inside an object**: the address has its own keys.' },
    { code: '  monday: [ { … }, { … }, { … } ]', explain: 'An **array of objects**: three lessons, each an object with the same four keys.' },
    { code: 'console.log(school.address.town);', explain: 'Two dots: into `address`, then read `town`: `Brookfield`.' },
    { code: 'console.log(school.clubs[1]);', explain: 'Into the `clubs` array, then index `1` — the **second** club: `Coding`.' },
    { code: 'console.log(school.monday[0].teacher);', explain: 'Chained access: the Monday array → first lesson object → its teacher: `Mr Osei`.' },
    { code: 'console.log(school.monday[1]);', explain: 'Stopping at `[1]` gives the **whole** second lesson object, so it prints in curly braces.' },
    { code: 'school.monday[2].room = "C7";', explain: 'Walk to the third lesson and **update** its room. Art moves from C5 to C7.' },
    { code: 'school.clubs.push("Drama");', explain: '`school.clubs` is an array, so `push` adds a new club at the end.' },
    { code: 'for (const lesson of school.monday) {', explain: 'Loop through the array of lessons. Each time round, `lesson` is **one whole lesson object**.' },
    { code: '  console.log(lesson.time + " " + lesson.subject + " in " + lesson.room);', explain: 'Use dot notation on the current lesson object to build a line of the timetable.' }
  ],
  mistakes: [
    {
      title: 'Skipping a level',
      wrong: `console.log(school.town);   // undefined`,
      right: `console.log(school.address.town);   // Brookfield`,
      why: '`town` lives inside `address`, not directly inside `school`. You must walk through every level in order.'
    },
    {
      title: 'Forgetting the index in an array of objects',
      wrong: `console.log(school.monday.teacher);   // undefined`,
      right: `console.log(school.monday[0].teacher);   // Mr Osei`,
      why: '`school.monday` is an **array**, and arrays do not have a `teacher` key. First pick **which** lesson with an index, then read its teacher.'
    },
    {
      title: 'A typo in the middle of the chain',
      wrong: `console.log(school.adress.town);`,
      right: `console.log(school.address.town);`,
      why: '`school.adress` (misspelt) is `undefined`, and you cannot read `.town` from `undefined`. The program crashes with *TypeError: Cannot read properties of undefined (reading \'town\')*. The word in brackets tells you which step failed — check the link **before** it.'
    },
    {
      title: 'Going past the end of the array',
      wrong: `console.log(school.monday[3].subject);`,
      right: `console.log(school.monday[2].subject);   // Art`,
      why: 'There are 3 lessons, at indexes 0, 1 and 2. `school.monday[3]` is `undefined`, so reading `.subject` from it crashes. The last item is at `length - 1`.'
    }
  ],
  teacher: {
    overview: 'Nesting is just **combining** what they already know: objects (dot) and arrays (index). The key skill is reading a chain **one step at a time** and knowing, at each step, "am I holding an object or an array?". The array-of-objects pattern is the most important shape in the whole course — Level 7\'s project and Level 10\'s apps rely on it.',
    script: [
      'Bring a real folder with a few sheets inside (or draw one): an address sheet, a clubs list, and a Monday timetable with three rows. Say: "This folder is the school object. Some sheets are objects, some are lists."',
      'Ask: "How would you find the town?" Let them describe it: open folder → address sheet → town. Write `school.address.town` and say "each dot = one step deeper".',
      'Ask: "How would you find Monday\'s first teacher?" Walk the path physically: folder → Monday sheet → first row → teacher. Write `school.monday[0].teacher` and box each step.',
      'Run the example. Before each line, ask them to say what type of thing they are holding at each step ("an object… now an array… now an object… now a string").',
      'Show `console.log(school.monday[1])` — stopping early gives a whole object. Ask: "Why curly braces?"',
      'Show the for...of loop. Say: "In an array of objects, each time round you are holding one whole lesson card." Let them add a fourth lesson and rerun.',
      'Show the typo mistake (`school.adress.town`) and read the error together. Say: "Undefined is fine. Going one step past undefined is a crash."',
      'Practice, then the quiz. Finish with the "describe the path" game: you name a value in the data, they write the chain.'
    ],
    questionsToAsk: [
      'In `school.monday[0].teacher`, what is `school.monday`? (An array of lesson objects.)',
      'What is `school.monday[0]`? (One lesson object — the first one.)',
      'How would you add a new club? (`school.clubs.push("Drama");`)',
      'In `for (const lesson of school.monday)`, what is `lesson` each time? (One whole lesson object.)',
      'Why does `school.adress.town` crash but `school.adress` does not? (`school.adress` is just undefined; reading `.town` from undefined is the error.)'
    ],
    watchFor: [
      'Forgetting the index: `school.monday.teacher`.',
      'Skipping a level: `school.town`.',
      'Losing track of whether they are holding an array or an object.',
      'Confusion between `undefined` (no crash) and "Cannot read properties of undefined" (crash).'
    ],
    explorerTips: 'Use real nested containers (a box with envelopes inside, with cards inside those). Have them physically "walk" each chain before typing it. Keep chains to two steps at first (`school.address.town`, `school.clubs[1]`), then build up to three and four.',
    challengerTips: 'Give them deeper data (houses with arrays of points) and ask them to write chains to reach specific values. Ask them to write functions that search an array of objects or count matches. Set the weekly-timetable challenge, which combines nesting, bracket notation with a variable, loops and `join`.'
  },
  explorer: {
    analogy: 'Think of **Russian nesting dolls**, or a **parcel inside a parcel**. To reach the smallest doll, you open the big one, then the next, then the next — one at a time, in order.\n\n- `school` → the big parcel.\n- `.monday` → open it and take out the Monday envelope (a list).\n- `[0]` → take the **first** card out of the envelope.\n- `.teacher` → read the teacher written on that card.\n\nYou cannot skip a parcel — and if one parcel is missing, you cannot open what was supposed to be inside it!'
  },
  challenger: {
    deeper: 'There is no limit to nesting: arrays of objects that contain arrays of objects, and so on. The trick is always the same — **at every step, know what you are holding**. When you store an object inside another object, the outer object holds a *link* to it rather than a separate copy. That means if you put the same inner object into two places and change it through one path, the change shows up through the other path too. You will meet this idea again in Level 9 when copying objects with spread.',
    code: `const school = {
  houses: [
    { name: "Falcon", points: [10, 25] },
    { name: "Otter", points: [30, 5, 12] }
  ]
};
console.log(school.houses[1].points[2]);
console.log(school.houses[0].name.length);
console.log(school.houses.length + school.houses[1].points.length);

const sharedRoom = { name: "Hall", seats: 200 };
const assembly = { room: sharedRoom };
const concert = { room: sharedRoom };
concert.room.seats = 150;
console.log(assembly.room.seats);`,
    output: `12
6
5
150`
  },
  practice: [
    {
      id: 'p1', type: 'predict',
      q: 'What will this print?',
      code: `const student = {
  name: "Tariq",
  pencilCase: { pens: 3, rulers: 1 }
};
console.log(student.pencilCase.pens);`,
      answer: '3',
      hints: ['First go into `pencilCase`, then read `pens`.'],
      solution: '`student.pencilCase` is the inner object `{ pens: 3, rulers: 1 }`, and `.pens` reads **3** from it.'
    },
    {
      id: 'p2', type: 'mcq',
      q: 'Which line reads `"Dr Patel"`?',
      code: `const lessons = [
  { subject: "Maths", teacher: "Mr Osei" },
  { subject: "Science", teacher: "Dr Patel" }
];`,
      options: ['lessons.1.teacher', 'lessons[1].teacher', 'lessons.teacher[1]', 'lessons[teacher][1]'],
      answer: 1,
      hints: ['`lessons` is an array — what do you need first to pick an item?', 'Pick the item, then read its key.'],
      solution: '`lessons[1].teacher` — first pick the **second** lesson with `[1]`, then read its `teacher`. Arrays are reached with an index in brackets, not with a dot.'
    },
    {
      id: 'p3', type: 'fill',
      q: 'Fill in the blanks so the program prints the captain\'s age, then the last quiz team member.',
      code: `const quizTeam = {
  captain: { name: "Ella", age: 12 },
  members: ["Ella", "Kofi", "Mei"]
};
console.log(quizTeam.___.age);
console.log(quizTeam.members[___]);`,
      blanks: [['captain'], ['2']],
      output: '12\nMei',
      hints: ['Which property holds the object with an `age`?', 'Array indexes start at 0. What index does the third item have?'],
      solution: '`quizTeam.captain.age` goes into the captain object and reads `12`. `quizTeam.members[2]` is the **third** member, `Mei`.'
    },
    {
      id: 'p4', type: 'tf',
      q: 'True or false: in the code below, `day[0]` is an object.',
      code: `const day = [
  { time: "9:00", subject: "History" },
  { time: "10:00", subject: "Music" }
];`,
      answer: true,
      hints: ['What does each item of this array look like?'],
      solution: '**True.** `day` is an array of objects, so `day[0]` is the whole first object: `{ time: "9:00", subject: "History" }`.'
    },
    {
      id: 'p5', type: 'predict',
      q: 'What does this print?',
      code: `const timetable = [
  { subject: "History", room: "B1" },
  { subject: "Music", room: "M2" }
];
console.log(timetable.room);`,
      options: ['B1', 'M2', 'undefined', '["B1", "M2"]'],
      answer: 2,
      hints: ['Does the **array** itself have a `room` key?'],
      solution: 'It prints **undefined**. `timetable` is an array; only the objects **inside** it have a `room`. You need an index first, like `timetable[0].room`.'
    },
    {
      id: 'p6', type: 'error',
      q: 'This code crashes with *TypeError: Cannot read properties of undefined (reading \'pudding\')*. Why?',
      code: `const pupil = {
  name: "Noah",
  lunch: { main: "pasta", pudding: "apple crumble" }
};
console.log(pupil.lunsh.pudding);`,
      options: [
        'Puddings cannot be stored in objects.',
        '`lunsh` is misspelt, so `pupil.lunsh` is undefined — and you cannot read `.pudding` from undefined.',
        'You must use brackets for every nested property.',
        'Objects can only be nested one level deep.'
      ],
      answer: 1,
      solutionCode: `const pupil = {
  name: "Noah",
  lunch: { main: "pasta", pudding: "apple crumble" }
};
console.log(pupil.lunch.pudding);`,
      output: 'apple crumble',
      hints: ['The error says it could not read `pudding`. Which step comes just before that?', 'Check the spelling of every key in the chain.'],
      solution: 'The typo `lunsh` gives `undefined`, and the next step tries to read `.pudding` from it, which crashes. Spelling it `lunch` fixes the chain and prints **apple crumble**.'
    },
    {
      id: 'p7', type: 'code',
      q: 'Use a `for...of` loop to print each Friday lesson in this format:\n`9:00 - PE`\n`10:00 - English`\n`11:00 - Computing`',
      starter: 'const fridayLessons = [\n  { time: "9:00", subject: "PE" },\n  { time: "10:00", subject: "English" },\n  { time: "11:00", subject: "Computing" }\n];\n\n// Loop and print each lesson\n',
      solutionCode: `const fridayLessons = [
  { time: "9:00", subject: "PE" },
  { time: "10:00", subject: "English" },
  { time: "11:00", subject: "Computing" }
];

for (const lesson of fridayLessons) {
  console.log(lesson.time + " - " + lesson.subject);
}`,
      check: { output: '9:00 - PE\n10:00 - English\n11:00 - Computing' },
      hints: ['`for (const lesson of fridayLessons)` gives you one lesson object each time.', 'Join `lesson.time`, `" - "` and `lesson.subject`.'],
      solution: 'Each time round the loop, `lesson` is one whole object, so `lesson.time` and `lesson.subject` read its facts. Joining them with `" - "` makes each line.'
    },
    {
      id: 'p8', type: 'predict', track: 'explorer',
      q: 'What does this print?',
      code: `const school = { clubs: ["Chess", "Coding", "Choir"] };
console.log(school.clubs[0]);`,
      answer: 'Chess',
      hints: ['Go into `clubs`, then take position 0.'],
      solution: '`school.clubs` is the array, and `[0]` is its **first** item: **Chess**.'
    },
    {
      id: 'p9', type: 'mcq', track: 'explorer',
      q: 'For `const bag = { lunchbox: { sandwich: "cheese", fruit: "pear" } };`, what is `bag.lunchbox`?',
      options: ['"cheese"', 'The whole lunchbox object: `{ sandwich: "cheese", fruit: "pear" }`', 'undefined', '"pear"'],
      answer: 1,
      hints: ['We only took one step into the bag.'],
      solution: 'Stopping after one step gives the **whole inner object**. To get the sandwich you need one more step: `bag.lunchbox.sandwich`.'
    },
    {
      id: 'p10', type: 'code', track: 'challenger',
      q: 'Write a function `countLessonsBy(day, teacher)` that **returns** how many lessons in the array `day` are taught by `teacher`.',
      starter: 'const tuesday = [\n  { subject: "Maths", teacher: "Mr Osei" },\n  { subject: "PE", teacher: "Ms Rossi" },\n  { subject: "Maths", teacher: "Mr Osei" },\n  { subject: "Art", teacher: "Ms Rossi" },\n  { subject: "Science", teacher: "Mr Osei" }\n];\n\nfunction countLessonsBy(day, teacher) {\n  // Your code here\n}\n',
      solutionCode: `const tuesday = [
  { subject: "Maths", teacher: "Mr Osei" },
  { subject: "PE", teacher: "Ms Rossi" },
  { subject: "Maths", teacher: "Mr Osei" },
  { subject: "Art", teacher: "Ms Rossi" },
  { subject: "Science", teacher: "Mr Osei" }
];

function countLessonsBy(day, teacher) {
  let count = 0;
  for (const lesson of day) {
    if (lesson.teacher === teacher) {
      count++;
    }
  }
  return count;
}`,
      check: {
        output: '3\n2\n0',
        tests: 'console.log(countLessonsBy(tuesday, "Mr Osei"));\nconsole.log(countLessonsBy(tuesday, "Ms Rossi"));\nconsole.log(countLessonsBy(tuesday, "Dr Patel"));'
      },
      hints: ['Start a counter at 0 before the loop.', 'Inside a `for...of` loop, compare `lesson.teacher` with `teacher` and add 1 when they match.'],
      solution: 'A counter starts at 0. The loop visits each lesson object, and whenever `lesson.teacher === teacher`, the counter goes up. After the loop, return the count: 3 for Mr Osei, 2 for Ms Rossi, and 0 for a teacher with no lessons.'
    },
    {
      id: 'p11', type: 'predict', track: 'challenger',
      q: 'Work out each chain one step at a time. What is printed?',
      code: `const school = {
  houses: [
    { name: "Falcon", points: [10, 25] },
    { name: "Otter", points: [30, 5, 12] }
  ]
};
console.log(school.houses[1].points[2]);
console.log(school.houses[0].name.length);
console.log(school.houses.length + school.houses[1].points.length);`,
      answer: '12\n6\n5',
      hints: ['`school.houses[1]` is the Otter object.', '`.length` works on strings and arrays.', 'The last line adds two lengths together.'],
      solution: 'Line 1: Otter\'s points are `[30, 5, 12]`, and index 2 is **12**. Line 2: `"Falcon".length` is **6**. Line 3: there are 2 houses, and Otter has 3 points, so 2 + 3 = **5**.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Week planner.** The `week` object has one key per day, and each day holds an array of lesson objects. Use a loop over the `days` array to print one line per day, showing the day, how many lessons it has, and the subjects joined with `", "`:\n\n`monday (2): Maths, Science`\n`tuesday (3): English, PE, Art`\n`wednesday (1): Music`',
    starter: 'const week = {\n  monday: [\n    { subject: "Maths", room: "A2" },\n    { subject: "Science", room: "Lab 1" }\n  ],\n  tuesday: [\n    { subject: "English", room: "B3" },\n    { subject: "PE", room: "Gym" },\n    { subject: "Art", room: "C5" }\n  ],\n  wednesday: [\n    { subject: "Music", room: "M2" }\n  ]\n};\nconst days = ["monday", "tuesday", "wednesday"];\n\n// For each day, print: day (number of lessons): subjects\n',
    solutionCode: `const week = {
  monday: [
    { subject: "Maths", room: "A2" },
    { subject: "Science", room: "Lab 1" }
  ],
  tuesday: [
    { subject: "English", room: "B3" },
    { subject: "PE", room: "Gym" },
    { subject: "Art", room: "C5" }
  ],
  wednesday: [
    { subject: "Music", room: "M2" }
  ]
};
const days = ["monday", "tuesday", "wednesday"];

for (const day of days) {
  const lessons = week[day];
  const subjects = [];
  for (const lesson of lessons) {
    subjects.push(lesson.subject);
  }
  console.log(day + " (" + lessons.length + "): " + subjects.join(", "));
}`,
    check: { output: 'monday (2): Maths, Science\ntuesday (3): English, PE, Art\nwednesday (1): Music' },
    hints: [
      'In the outer loop, `day` holds a key name as text, like `"monday"`. Which notation reads a key from a variable?',
      '`week[day]` gives that day\'s array of lessons. Its `.length` is the number of lessons.',
      'Make an empty array, use an inner loop to `push` each `lesson.subject` into it, then `join(", ")` it.'
    ],
    solution: 'The outer loop goes through the day names. `week[day]` uses **bracket notation** because the key is in a variable, and gives that day\'s array of lesson objects. An inner loop collects each `lesson.subject` into a new array with `push`, and `join(", ")` turns it into one string. Each line combines the day name, the array\'s `length` and the joined subjects.'
  },
  quiz: [
    {
      q: 'What is `pet.owner.name`?',
      code: 'const pet = { owner: { name: "Leo", age: 12 } };',
      options: ['owner', 'Leo', 'undefined', 'An error'],
      answer: 1,
      hint: 'Go into `owner`, then read `name`.',
      explain: '`pet.owner` is the inner object, and `.name` reads `"Leo"` from it.'
    },
    {
      q: 'What is `list[1].x`?',
      code: 'const list = [{ x: 1 }, { x: 2 }];',
      options: ['1', 'undefined', '[{ x: 2 }]', '2'],
      answer: 3,
      hint: 'Index 1 is the second item.',
      explain: '`list[1]` is the second object, `{ x: 2 }`, and its `x` is **2**.'
    },
    {
      q: 'What is an "array of objects"?',
      options: ['A list where every item is an object', 'An object with no properties', 'An array that holds only numbers', 'A function inside an array'],
      answer: 0,
      hint: 'Think of the Monday lessons.',
      explain: 'An array of objects is a list whose items are objects — like a list of lessons, each with a time, subject and teacher.'
    },
    {
      q: 'In `school.monday[0].teacher`, what kind of value is `school.monday`?',
      options: ['A string', 'An object', 'An array', 'A number'],
      answer: 2,
      hint: 'What comes right after it?',
      explain: '`school.monday` is followed by `[0]` because it is an **array** of lesson objects.'
    },
    {
      q: 'If `a.b` is `undefined`, what happens with `a.b.c`?',
      options: ['It prints undefined', 'An error: Cannot read properties of undefined', 'It prints null', 'JavaScript creates b for you'],
      answer: 1,
      hint: 'Can you look inside nothing?',
      explain: 'Reading a property **from** `undefined` is an error: *TypeError: Cannot read properties of undefined*.'
    }
  ],
  flashcards: [
    { front: 'How do you read a value two objects deep?', back: 'Use two dots: `school.address.town`.' },
    { front: 'How do you read a key from the first object in an array?', back: 'Index first, then dot: `lessons[0].teacher`.' },
    { front: 'What does `for...of` give you in an array of objects?', back: 'One whole object each time round the loop.' },
    { front: 'Why might `a.b.c` crash?', back: 'If `a.b` is `undefined`, you cannot read `.c` from it.' }
  ],
  summary: [
    'Objects and arrays can be **nested**: objects in objects, arrays in objects, objects in arrays.',
    'Each `.key` or `[index]` moves one level deeper — read chains left to right.',
    'An **array of objects** is the most common data shape: `school.monday[0].teacher`.',
    'Change nested data by walking to it and assigning, or with `push` for nested arrays.',
    'If a link in the chain is `undefined`, going one step further causes an error.'
  ]
});
