JSA.lesson({
  id: 'l9-2',
  title: 'Destructuring',
  objectives: [
    'Unpack items from an array into separate variables in one line, including skipping items.',
    'Swap the values of two variables with `[a, b] = [b, a]`.',
    'Unpack properties from an object, rename them and give them default values.',
    'Destructure an object straight inside a function\'s parameters.'
  ],
  explanation: [
    'Very often you have an array or an object and you want its pieces in separate variables. So far that meant one line per piece: `const gold = podium[0];`, then `const silver = podium[1];`, then `const bronze = podium[2];`. That is a lot of repeating yourself.',
    '**Destructuring** means **unpacking**: pulling values out of an array or object and storing them in separate variables, all in one line. It does not change the original array or object at all. It just copies values out.',
    '**Array destructuring** uses square brackets on the **left** of the `=`: `const [gold, silver, bronze] = podium;`. Values are matched by **position**: the first variable gets item 0, the second gets item 1, and so on. Extra items with no variable are simply ignored. To **skip** an item, leave an empty gap between two commas: `const [gold, , bronze] = podium;`.',
    'Destructuring gives you a brilliant trick for **swapping** two variables: `[a, b] = [b, a];`. JavaScript first builds a new array from the current values on the right, then unpacks it into the variables on the left. Remember the swap puzzle from Level 2 that needed a spare variable? Now it takes one line.',
    '**Object destructuring** uses curly brackets: `const { team, goals } = player;`. Values are matched by **property name**, not position, so the order inside the brackets does not matter. Each variable gets the value of the property with the same name.',
    'Two extras make object destructuring even more useful. To store a property under a **different variable name**, use a colon: `const { name: star } = player;` means "take the name property and put it into a variable called star". To give a **default value**, use `=`: `const { assists = 0 } = player;` means "use 0 if player has no assists property".',
    'You can also destructure **inside a function\'s brackets**. `function playerCard({ name, goals }) { … }` takes an object as its argument and unpacks the name and goals the moment it arrives. This is very common in real code, because the caller only has to pass one object.'
  ],
  keyTerms: [
    { term: 'destructuring', meaning: 'Unpacking values from an array or object into separate variables in a single line.' },
    { term: 'array destructuring', meaning: 'Unpacking an array with square brackets on the left of `=`. Values are matched by position.' },
    { term: 'object destructuring', meaning: 'Unpacking an object with curly brackets on the left of `=`. Values are matched by property name.' },
    { term: 'rename', meaning: 'Storing a property in a variable with a different name, using a colon: `{ name: star }`.' },
    { term: 'default value', meaning: 'A back-up value, set with `=`, that is used when the property or item is missing (undefined).' },
    { term: 'swap', meaning: 'Exchanging the values of two variables, so each ends up holding what the other had.' }
  ],
  realLife: {
    emoji: '🏅',
    title: 'Sports day medals and kit bags',
    text: 'After a race, the runners stand on the podium in order and the medals are handed out **by position**: whoever is first gets gold, second gets silver, third gets bronze. That is array destructuring. Now think about a sports kit bag with **labelled pockets**: boots, water bottle, snack. When you need your boots, you do not count pockets, you go straight to the one labelled *boots*. That is object destructuring: you ask for each value **by its name**.'
  },
  visual: [
    {
      type: 'array',
      caption: 'const [gold, silver, bronze] = podium; — gold gets index 0, silver gets index 1, bronze gets index 2. Tariq has no variable, so he is ignored.',
      name: 'podium',
      items: ['"Priya"', '"Leo"', '"Mei"', '"Tariq"']
    },
    {
      type: 'object',
      caption: 'const { team, goals, name: star } = player; — each variable is matched to a property by NAME, so the order does not matter.',
      name: 'player',
      props: [
        { key: 'name', value: '"Kofi"' },
        { key: 'team', value: '"Hawks"' },
        { key: 'goals', value: '12' }
      ]
    },
    {
      type: 'compare',
      caption: 'Array destructuring vs object destructuring',
      columns: [
        {
          title: 'Arrays',
          emoji: '🥇',
          points: [
            'Square brackets: `const [a, b] = list;`',
            'Matched by **position** (index 0, 1, 2…)',
            'You choose any variable names you like',
            'Skip an item with an empty gap: `[a, , c]`'
          ]
        },
        {
          title: 'Objects',
          emoji: '🎒',
          points: [
            'Curly brackets: `const { team, goals } = player;`',
            'Matched by **property name**',
            'Order inside the brackets does not matter',
            'Rename with a colon, add defaults with `=`'
          ]
        }
      ]
    }
  ],
  syntax: {
    code: `const [first, second] = someArray;        // by position
const [first, , third] = someArray;       // skip an item
[a, b] = [b, a];                          // swap two variables
const { key1, key2 } = someObject;        // by property name
const { key1: newName } = someObject;     // rename
const { key3 = "default" } = someObject;  // default value
function show({ key1, key2 }) { }         // in a function's parameters`,
    notes: [
      'The brackets go on the **left** of `=`. On the left they mean "unpack into these variables".',
      'Square brackets for arrays, curly brackets for objects.',
      'In a rename, the real property name is on the **left** of the colon and your new variable name is on the **right**.',
      'A default is only used when the value is `undefined` (missing).',
      'Destructuring never changes the original array or object.'
    ]
  },
  example: {
    title: 'Sports day results',
    code: `// 1. Array destructuring: matched by position
const podium = ["Priya", "Leo", "Mei", "Tariq"];
const [gold, silver, bronze] = podium;
console.log(\`Gold: \${gold}, Silver: \${silver}, Bronze: \${bronze}\`);

// 2. Skip an item with an empty gap
const [winner, , third] = podium;
console.log(\`\${winner} finished ahead of \${third}\`);

// 3. Swap two variables in one line
let keeper = "Sam";
let striker = "Lina";
[keeper, striker] = [striker, keeper];
console.log(\`Keeper: \${keeper}, Striker: \${striker}\`);

// 4. Object destructuring: matched by property name
const player = { name: "Kofi", team: "Hawks", goals: 12 };
const { team, goals, name: star, assists = 0 } = player;
console.log(\`\${star} plays for the \${team}\`);
console.log(\`Goals: \${goals}, Assists: \${assists}\`);

// 5. Destructuring in a function's parameters
function playerCard({ name, goals }) {
  return \`\${name}: \${goals} goals\`;
}
console.log(playerCard({ name: "Ella", goals: 9 }));`,
    output: `Gold: Priya, Silver: Leo, Bronze: Mei
Priya finished ahead of Mei
Keeper: Lina, Striker: Sam
Kofi plays for the Hawks
Goals: 12, Assists: 0
Ella: 9 goals`
  },
  lineByLine: [
    { code: 'const [gold, silver, bronze] = podium;', explain: 'Square brackets on the left mean "unpack this array". `gold` gets item 0 (Priya), `silver` gets item 1 (Leo) and `bronze` gets item 2 (Mei). Tariq is item 3, but there is no variable for him, so he is ignored. `podium` itself is not changed.' },
    { code: 'const [winner, , third] = podium;', explain: 'The empty gap between the two commas skips item 1. So `winner` gets Priya, Leo is skipped, and `third` gets Mei.' },
    { code: '[keeper, striker] = [striker, keeper];', explain: 'Read the right side first: it builds a brand-new array from the **current** values, `["Lina", "Sam"]`. Then the left side unpacks it: keeper gets Lina and striker gets Sam. There is no `let`, because both variables already exist.' },
    { code: 'const { team, goals, name: star, assists = 0 } = player;', explain: 'Curly brackets mean "unpack this object by name". `team` gets the team property and `goals` gets the goals property. `name: star` takes the name property and stores it in a variable called `star`. `player` has no assists property, so `assists` uses its default of 0.' },
    { code: 'function playerCard({ name, goals }) {', explain: 'The function\'s parameter is a destructuring pattern. Whatever object is passed in gets unpacked straight away into two local variables, `name` and `goals`. These belong to the function and are separate from the `goals` variable outside it.' },
    { code: 'return \`\${name}: \${goals} goals\`;', explain: 'Inside the function, the unpacked values are used like any other variables, here in a template literal from the last lesson.' },
    { code: 'console.log(playerCard({ name: "Ella", goals: 9 }));', explain: 'We pass ONE object. The function unpacks Ella and 9 and returns *Ella: 9 goals*, which is printed.' }
  ],
  mistakes: [
    {
      title: 'Using curly brackets to unpack an array',
      wrong: `const podium = ["Priya", "Leo", "Mei"];
const { first, second } = podium;
console.log(first, second);`,
      right: `const podium = ["Priya", "Leo", "Mei"];
const [first, second] = podium;
console.log(first, second);`,
      why: 'Curly brackets look for **properties** called `first` and `second`. An array has no properties with those names, so both variables are `undefined`, and there is no error message to warn you. Arrays are unpacked by position, so they need **square** brackets.'
    },
    {
      title: 'A variable name that does not match any property',
      wrong: `const player = { team: "Hawks", goals: 12 };
const { goal } = player;
console.log(goal);`,
      right: `const player = { team: "Hawks", goals: 12 };
const { goals } = player;
console.log(goals);`,
      why: 'Object destructuring matches by **exact** property name. There is no `goal` property (it is `goals`, with an s), so `goal` is `undefined`. If you really want a different variable name, rename it: `const { goals: goal } = player;`.'
    },
    {
      title: 'Writing the rename back to front',
      wrong: `const player = { team: "Hawks", goals: 12 };
const { club: team } = player;
console.log(club);`,
      right: `const player = { team: "Hawks", goals: 12 };
const { team: club } = player;
console.log(club);`,
      why: 'Read the colon as "goes into": `{ team: club }` means "take the team property and put it into club". The wrong version looks for a property called `club` (there is none) and makes a variable called `team`, so `club` does not exist and you get *ReferenceError: club is not defined*. Real property name on the left, new name on the right.'
    },
    {
      title: 'Adding let to a swap',
      wrong: `let keeper = "Sam";
let striker = "Lina";
let [keeper, striker] = [striker, keeper];`,
      right: `let keeper = "Sam";
let striker = "Lina";
[keeper, striker] = [striker, keeper];`,
      why: '`let` creates **new** variables, but `keeper` and `striker` already exist, so JavaScript complains that the identifier *has already been declared*. A swap changes existing variables, so it needs no keyword at the start.'
    }
  ],
  teacher: {
    overview: 'Destructuring is just **unpacking**: taking values out of an array or object and putting them into separate variables in one line. Two rules carry the whole lesson: arrays unpack **by position** with square brackets, and objects unpack **by name** with curly brackets. The one-line swap is the "wow" moment, so link it back to the Level 2 swap puzzle that needed a spare variable.',
    script: [
      'Before the screen: line up three cups or chairs labelled 1st, 2nd and 3rd, with name cards inside: Priya, Leo, Mei. Have three sticky notes ready, labelled gold, silver and bronze.',
      'Say: "Sports day is over. Who gets gold? Whoever is in position 0. We could write three lines to hand out the medals, or just one." Stick the notes on the cups in order, saying "gold gets position 0, silver gets position 1, bronze gets position 2".',
      'Show `const [gold, silver, bronze] = podium;` and run it. Ask: "What happened to Tariq in position 3?" (No variable asked for him, so he is ignored. The array is not changed.)',
      'Show skipping with `[winner, , third]`. Ask them to guess what the empty gap does before you run it.',
      'Swap time. Ask: "Remember the swap puzzle from Level 2? How many lines did it take?" (Three, with a spare variable.) Show `[keeper, striker] = [striker, keeper];` and run it. Act it out: two students swap seats at the same moment.',
      'Move to objects. Draw a kit bag with labelled pockets: name, team, goals. Say: "With objects we do not care about order. We ask for pockets by name." Show `const { team, goals } = player;` and swap the order of the names to prove it still works.',
      'Show renaming with `name: star` and read it aloud as "take name and put it into star". Show the default `assists = 0` and ask why it is needed. (The player object has no assists property.)',
      'Show the function with `{ name, goals }` in its brackets. Say: "The function unpacks the object the moment it arrives." Then give 15 minutes of practice and finish with the quiz.'
    ],
    questionsToAsk: [
      'Which brackets do you use to unpack an array, and which for an object? (Square brackets for arrays, curly brackets for objects.)',
      'In `const [a, , c] = [5, 6, 7];`, what is in c? (7, because the empty gap skips 6.)',
      'Does destructuring change the original array or object? (No. It only copies values out into new variables.)',
      'In `const { goals: total } = player;`, which is the property name and which is the new variable? (goals is the property; total is the new variable.)',
      'When is a default value like `assists = 0` used? (Only when that property is missing, which means its value is undefined.)'
    ],
    watchFor: [
      'Mixing up the brackets. Curly brackets on an array give `undefined` with no error, so they may not notice.',
      'Reading the rename colon backwards and expecting the new name on the left.',
      'Believing object destructuring works by position and trying to "line up" the names with the order of the properties.',
      'Adding `let` to a swap of variables that already exist.'
    ],
    explorerTips: 'Keep the cups and name cards out for arrays, and use a real bag with labelled pockets (or labelled envelopes) for objects. Spend most of the time on arrays first. Only add renaming and defaults once plain object destructuring feels easy. Let them unpack an array of their own three favourite athletes or teams.',
    challengerTips: 'Show nested destructuring, defaults that ignore `null`, and destructuring inside function parameters (see the challenger section). Ask them to explain why a swap line starting with `[` breaks if the line above has no semicolon. Then set the league-table challenge and ask them to make it work for any table, not just the example.'
  },
  explorer: {
    analogy: 'Picture the **medal ceremony**. The runners stand in a line: Priya first, Leo second, Mei third. The steward walks along the line handing out medals **in order**: the first person gets gold, the second gets silver, the third gets bronze. That is array destructuring:\n\n- `const [gold, silver, bronze] = podium;` matches by **place in the line**.\n\nNow picture a **kit bag with labelled pockets**: one says *boots*, one says *water*, one says *snack*. You do not care which pocket comes first. You just reach into the pocket with the right label. That is object destructuring:\n\n- `const { boots, snack } = kitBag;` matches by **name**.'
  },
  challenger: {
    deeper: 'Destructuring patterns can be **nested** to reach inside objects within objects, or arrays within objects, all in one go. In the code below, `coach: { first }` does **not** create a variable called `coach`. It means "go into the coach property and unpack first from it".\n\nTwo more details are worth knowing:\n\n- A default is only used when the value is `undefined`. A value of `null` counts as a real value, so the default is **not** used.\n- If a line starts with `[`, like a swap, the line above **must** end with a semicolon. Otherwise JavaScript may glue the two lines together and try to read an index from the previous value, causing a confusing error.',
    code: `const team = {
  title: "Rockets",
  coach: { first: "Noah", years: 4 },
  scores: [3, 1, 2]
};
const { title, coach: { first }, scores: [opener, , closer] } = team;
console.log(\`\${title}, coached by \${first}\`);
console.log(\`First game: \${opener}, last game: \${closer}\`);

const { captain = "TBC", vice = "TBC" } = { captain: null };
console.log(captain, vice);`,
    output: `Rockets, coached by Noah
First game: 3, last game: 2
null TBC`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'Which line puts the first two items of `const scores = [7, 4, 9];` into variables called `a` and `b`?',
      options: ['const { a, b } = scores;', 'const a, b = scores;', 'const [a, b] = scores;', 'const [a, b] == scores;'],
      answer: 2,
      hints: ['`scores` is an array. Which brackets match arrays?', 'Destructuring uses a single `=`, the same as normal assignment.'],
      solution: '`const [a, b] = scores;` uses square brackets because it is an array. `a` gets 7 and `b` gets 4, and the 9 is ignored. Curly brackets would look for properties called a and b and give `undefined`.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What will this code print?',
      code: `const lineup = ["Zara", "Amir", "Noah", "Ella"];
const [first, , third, fourth] = lineup;
console.log(first, third, fourth);`,
      answer: 'Zara Noah Ella',
      hints: ['Write the index numbers 0, 1, 2, 3 under the names.', 'The empty gap uses up index 1 without storing it.'],
      solution: 'It prints **Zara Noah Ella**. `first` gets index 0 (Zara), the empty gap skips index 1 (Amir), `third` gets index 2 (Noah) and `fourth` gets index 3 (Ella).'
    },
    {
      id: 'p3', type: 'fill',
      q: 'Fill in the blanks so the code prints *Rovers scored 3*. The goals must end up in a variable called `goals`.',
      code: `const match = { home: "Rovers", away: "United", homeGoals: 3 };
const { ___, homeGoals: ___ } = match;
console.log(\`\${home} scored \${goals}\`);`,
      blanks: [['home'], ['goals']],
      output: 'Rovers scored 3',
      hints: ['The template literal uses two variables: `home` and `goals`. Which one matches a property name exactly?', 'In a rename, the property name goes on the left of the colon and the new variable name goes on the right.'],
      solution: 'The first blank is `home`, which matches the home property exactly. The second blank is `goals`: `homeGoals: goals` takes the homeGoals property and stores it in a new variable called goals.'
    },
    {
      id: 'p4', type: 'error',
      q: 'This code prints *undefined coaches hockey*. Why?',
      code: `const coach = { name: "Mei", sport: "hockey" };
const { coachName, sport } = coach;
console.log(\`\${coachName} coaches \${sport}\`);`,
      options: [
        '`sport` should be inside square brackets.',
        'You cannot destructure two properties in one line.',
        'Template literals cannot show variables made by destructuring.',
        'The object has no property called `coachName`. To use that variable name, rename the name property: `{ name: coachName, sport }`.'
      ],
      answer: 3,
      solutionCode: `const coach = { name: "Mei", sport: "hockey" };
const { name: coachName, sport } = coach;
console.log(\`\${coachName} coaches \${sport}\`);`,
      output: 'Mei coaches hockey',
      hints: ['`sport` worked fine. What is different about `coachName`?', 'Object destructuring looks for a property with exactly the same name as the variable.'],
      solution: 'Object destructuring matches by property name, and `coach` has no `coachName` property, so that variable is `undefined`. Renaming fixes it: `{ name: coachName }` takes the name property and stores it in `coachName`. Now it prints *Mei coaches hockey*.'
    },
    {
      id: 'p5', type: 'code',
      q: 'Two players are in the wrong positions. Use **one line** of destructuring to swap the values of `left` and `right`.',
      starter: 'let left = "Kofi";\nlet right = "Lina";\n\n// Swap them with ONE line here\n\nconsole.log(left, right);\n',
      solutionCode: `let left = "Kofi";
let right = "Lina";

[left, right] = [right, left];

console.log(left, right);`,
      check: { output: 'Lina Kofi' },
      hints: ['Put the two variables in square brackets on the left of `=`.', 'On the right, make an array of the same two variables in the opposite order. No `let`!'],
      solution: '`[left, right] = [right, left];` builds the array `["Lina", "Kofi"]` from the current values, then unpacks it, so left gets Lina and right gets Kofi. It prints *Lina Kofi*.'
    },
    {
      id: 'p6', type: 'tf',
      q: 'True or false: in object destructuring, the names inside `{ }` must be in the same order as the properties in the object.',
      answer: false,
      hints: ['Are objects unpacked by position or by name?'],
      solution: '**False.** Object destructuring matches each variable to the property with the same **name**, so the order does not matter. `const { goals, team } = player;` works just as well as `const { team, goals } = player;`. Only arrays care about order.'
    },
    {
      id: 'p7', type: 'code',
      q: 'Write a function `describeTeam` that destructures `title` and `wins` **in its parameter brackets** and returns a sentence like *Falcons have won 5 games*.',
      starter: 'function describeTeam(/* destructure here */) {\n  // return a template literal\n}\n',
      solutionCode: `function describeTeam({ title, wins }) {
  return \`\${title} have won \${wins} games\`;
}`,
      check: {
        tests: 'console.log(describeTeam({ title: "Falcons", wins: 5 }));\nconsole.log(describeTeam({ wins: 11, title: "Comets" }));',
        output: 'Falcons have won 5 games\nComets have won 11 games'
      },
      hints: ['Instead of a normal parameter name, write curly brackets with the two property names inside: `({ title, wins })`.', 'Then use `title` and `wins` in a template literal after `return`.'],
      solution: '`function describeTeam({ title, wins })` unpacks the object as soon as it arrives. The second test passes the properties in a different order and it still works, because objects are matched by name.'
    },
    {
      id: 'p8', type: 'predict', track: 'explorer',
      q: 'What does this print?',
      code: `const kit = ["boots", "shin pads", "water bottle"];
const [a, b] = kit;
console.log(b);`,
      options: ['boots', 'shin pads', 'water bottle', 'undefined'],
      answer: 1,
      hints: ['`a` takes the item at position 0. Which position does `b` take?'],
      solution: 'It prints **shin pads**. `a` gets item 0 (boots) and `b` gets item 1 (shin pads). The water bottle has no variable, so it is ignored.'
    },
    {
      id: 'p9', type: 'code', track: 'explorer',
      q: 'Use object destructuring to unpack `wins` and `losses` from `record`, then print *Wins: 8, Losses: 2* with a template literal.',
      starter: 'const record = { wins: 8, losses: 2 };\n\n// 1. Unpack wins and losses in ONE line\n\n// 2. Print them with a template literal\n',
      solutionCode: `const record = { wins: 8, losses: 2 };
const { wins, losses } = record;
console.log(\`Wins: \${wins}, Losses: \${losses}\`);`,
      check: { output: 'Wins: 8, Losses: 2' },
      hints: ['Start with `const { wins, losses } = record;`', 'Then use `\${wins}` and `\${losses}` inside backticks.'],
      solution: '`const { wins, losses } = record;` makes two variables named after the properties. Then the template literal slots them in.'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger',
      q: 'Defaults are tricky! What does this print?',
      code: `const settings = { rounds: undefined, timer: null };
const { rounds = 3, timer = 60, bonus = 10 } = settings;
console.log(rounds, timer, bonus);`,
      answer: '3 null 10',
      hints: ['A default is used when the value is `undefined`.', '`null` is a real value that someone set on purpose. Does it count as missing?'],
      solution: 'It prints **3 null 10**. `rounds` is `undefined`, so its default 3 is used. `timer` is `null`, which is a real value, so the default is **not** used. `bonus` does not exist at all (undefined), so its default 10 is used.'
    },
    {
      id: 'p11', type: 'code', track: 'challenger',
      q: 'Write a function `result` that takes a match object like `{ home: "Rovers", away: "City", score: [2, 1] }` and returns *Rovers 2 - 1 City*. Use object destructuring for the teams AND array destructuring for the score.',
      starter: 'function result(match) {\n  // unpack the object and the score array, then return the line\n}\n',
      solutionCode: `function result({ home, away, score }) {
  const [homeGoals, awayGoals] = score;
  return \`\${home} \${homeGoals} - \${awayGoals} \${away}\`;
}`,
      check: {
        tests: 'console.log(result({ home: "Rovers", away: "City", score: [2, 1] }));\nconsole.log(result({ home: "Owls", away: "Hawks", score: [0, 4] }));',
        output: 'Rovers 2 - 1 City\nOwls 0 - 4 Hawks'
      },
      hints: ['Unpack `home`, `away` and `score` from the object first (in the brackets or on the first line).', '`score` is an array, so unpack it with square brackets into two new variables.'],
      solution: 'Unpack the object by name (`home`, `away`, `score`), then unpack the `score` array by position into `homeGoals` and `awayGoals`. Challengers can even do it all in the parameter: `function result({ home, away, score: [homeGoals, awayGoals] })`.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**League leaders.** `table` is an array of team objects, sorted with the leader first. Write a function `announceTop(table)` that returns a sentence like *Hawks lead Owls by 3 points*. You must use **array destructuring** to grab the first two teams and **object destructuring with renaming** to get their names and points. It will also be tested with a different table.',
    starter: 'const table = [\n  { team: "Hawks", points: 21 },\n  { team: "Owls", points: 18 },\n  { team: "Foxes", points: 15 },\n  { team: "Bears", points: 9 }\n];\n\nfunction announceTop(table) {\n  // 1. Unpack the first two teams from the array\n  // 2. Unpack (and rename) their team and points\n  // 3. Return the sentence\n}\n\nconsole.log(announceTop(table));\n',
    solutionCode: `const table = [
  { team: "Hawks", points: 21 },
  { team: "Owls", points: 18 },
  { team: "Foxes", points: 15 },
  { team: "Bears", points: 9 }
];

function announceTop(table) {
  const [leader, runnerUp] = table;
  const { team: firstTeam, points: firstPoints } = leader;
  const { team: secondTeam, points: secondPoints } = runnerUp;
  return \`\${firstTeam} lead \${secondTeam} by \${firstPoints - secondPoints} points\`;
}

console.log(announceTop(table));`,
    check: {
      tests: 'console.log(announceTop([{ team: "Sharks", points: 30 }, { team: "Wolves", points: 25 }, { team: "Crows", points: 2 }]));',
      output: 'Hawks lead Owls by 3 points\nSharks lead Wolves by 5 points'
    },
    hints: [
      'Step 1: `const [leader, runnerUp] = table;` gives you the first two objects. The rest are ignored.',
      'Both objects have properties called `team` and `points`. If you unpack both without renaming, the names clash! Rename them, e.g. `{ team: firstTeam, points: firstPoints }`.',
      'The gap is the first team\'s points minus the second team\'s points. Work it out inside a placeholder.'
    ],
    solution: 'Array destructuring takes the first two objects by position. Because both objects use the same property names, renaming is essential: `{ team: firstTeam, points: firstPoints }` and `{ team: secondTeam, points: secondPoints }`. Then a template literal builds the sentence with the gap worked out inside a placeholder. Challengers can do steps 1 and 2 in one nested line: `const [{ team: firstTeam, points: firstPoints }, { team: secondTeam, points: secondPoints }] = table;`.'
  },
  quiz: [
    {
      q: 'What does destructuring do?',
      options: [
        'It deletes items from an array',
        'It unpacks values from an array or object into separate variables',
        'It sorts an array into order',
        'It joins two objects together'
      ],
      answer: 1,
      hint: 'Think of unpacking a kit bag.',
      explain: 'Destructuring copies values out of an array or object into separate variables in one line. The original is not changed.'
    },
    {
      q: 'What does this print?',
      code: 'const [x, y] = [10, 20, 30];\nconsole.log(y);',
      options: ['10', '30', '20', 'undefined'],
      answer: 2,
      hint: 'x takes position 0. Which position does y take?',
      explain: 'Array destructuring works by position: x gets 10 and y gets 20. The 30 has no variable, so it is ignored.'
    },
    {
      q: 'What does this print?',
      code: 'const racer = { lane: 3, time: 14 };\nconst { time, lane } = racer;\nconsole.log(lane);',
      options: ['14', 'undefined', 'An error, because the order is wrong', '3'],
      answer: 3,
      hint: 'Are objects unpacked by position or by name?',
      explain: 'Object destructuring matches by property name, so `lane` gets the lane property (3) even though it is written second.'
    },
    {
      q: 'After this code runs, what is stored in `a`?',
      code: 'let a = "red";\nlet b = "blue";\n[a, b] = [b, a];',
      options: ['"red"', '"blue"', 'undefined', '["blue", "red"]'],
      answer: 1,
      hint: 'The right side is built first from the current values: ["blue", "red"].',
      explain: 'The right side makes the array ["blue", "red"], which is then unpacked: a gets "blue" and b gets "red". The two values have swapped.'
    },
    {
      q: 'In `const { goals = 0 } = player;`, when is the default value 0 used?',
      options: [
        'Only when player has no goals value (it is undefined)',
        'Always: it replaces the real value',
        'Only when goals is bigger than 0',
        'Never, because defaults only work with arrays'
      ],
      answer: 0,
      hint: 'A default is a back-up plan.',
      explain: 'A default is only used when the value is missing (undefined). If player has a real goals value, that value is used instead.'
    }
  ],
  flashcards: [
    { front: 'What is destructuring?', back: 'Unpacking values from an array or object into separate variables in one line.' },
    { front: 'How are arrays unpacked?', back: 'With square brackets, by position: `const [a, b] = list;`' },
    { front: 'How are objects unpacked?', back: 'With curly brackets, by property name: `const { team, goals } = player;`' },
    { front: 'How do you swap a and b in one line?', back: '`[a, b] = [b, a];`' },
    { front: 'What does `{ name: star }` mean in object destructuring?', back: 'Take the name property and store it in a new variable called star.' }
  ],
  summary: [
    '**Destructuring** unpacks values from arrays and objects into variables in one line, without changing the original.',
    'Arrays use **square brackets** and match by **position**. Skip items with an empty gap: `[a, , c]`.',
    'Swap two variables with `[a, b] = [b, a];`, with no spare variable needed.',
    'Objects use **curly brackets** and match by **property name**, so order does not matter.',
    'Rename with a colon (`{ name: star }`) and set defaults with `=` (`{ assists = 0 }`).',
    'Functions can destructure their parameters: `function card({ name, goals }) { … }`.'
  ]
});
