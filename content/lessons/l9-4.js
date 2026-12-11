JSA.lesson({
  id: 'l9-4',
  title: 'Rest Parameters',
  objectives: [
    'Write a function that accepts any number of arguments using a rest parameter like `...marks`.',
    'Loop through the rest parameter, because it is a real array, to total or average the values.',
    'Combine normal parameters with a rest parameter, keeping the rest parameter last.',
    'Tell rest and spread apart, and use rest in array and object destructuring.'
  ],
  explanation: [
    'Every function you have written so far has had a **fixed** number of parameters, like `function add(a, b)`. But some jobs need "as many as you like". A teacher adding up marks does not know whether a pupil sat 2 tests or 10.',
    'A **rest parameter** solves this. Write three dots before the **last** parameter\'s name: `function total(...marks)`. When the function is called, the rest parameter **gathers** all the arguments into one real array. So `total(8, 6)` gives `marks` the value `[8, 6]`, `total(7, 9, 10, 4)` gives `[7, 9, 10, 4]`, and `total()` with nothing gives an empty array, `[]`.',
    'Because the rest parameter is a real array, you can use everything you know about arrays on it: `.length`, indexes like `marks[0]`, `for...of` loops and `forEach`.',
    'You can mix normal parameters with a rest parameter: `function report(student, ...marks)`. The normal parameters fill up first, from the left. The rest parameter collects **whatever is left over**, which is exactly where the name comes from. Two rules: there can only be **one** rest parameter, and it must be the **last** one.',
    'Wait, three dots? Isn\'t that spread? Yes: **same dots, opposite jobs**. **Spread unpacks**: it turns an array into separate values, for example in a function call like `Math.max(...prices)`. **Rest packs**: it turns separate values into an array, in a function\'s parameter list. The trick is to look at **where** the dots are. In a parameter list, or on the left of `=`, they are rest. Anywhere else, they are spread.',
    'Rest also works in **destructuring**. `const [best, ...others] = [19, 15, 12, 11];` puts 19 into `best` and gathers the remaining items into a new array, `others`. With objects, `const { first, ...marks } = student;` gathers all the properties you did not name into a new object. Here too, the rest part must come last.'
  ],
  keyTerms: [
    { term: 'rest parameter', meaning: 'A last parameter written with three dots, like `...marks`, that gathers all the remaining arguments into an array.' },
    { term: 'parameter', meaning: 'A named input slot in a function\'s definition, such as `student` in `function report(student)`.' },
    { term: 'argument', meaning: 'An actual value passed into a function when you call it, such as `"Maya"` in `report("Maya")`.' },
    { term: 'gather (pack)', meaning: 'What rest does: collect several separate values into one array.' },
    { term: 'unpack', meaning: 'What spread does: take the items out of an array as separate values.' },
    { term: 'rest element', meaning: 'Three dots in a destructuring pattern, like `[best, ...others]`, that collect the items or properties left over.' }
  ],
  realLife: {
    emoji: '📝',
    title: 'The test-paper folder',
    text: 'At the end of a test the teacher says: *"Put your answer sheets in the folder."* Whether 3 pupils turn up or 30, every sheet goes into **one folder**. The teacher does not need a separate hand for each pupil, because the folder collects however many arrive. A rest parameter is that folder: it gathers any number of arguments into one array. And if the teacher says *"Class captain, hand me the register. Everyone else, sheets in the folder,"* that is a normal parameter first (the register) followed by a rest parameter for **the rest**.'
  },
  visual: [
    {
      type: 'table',
      caption: 'Calling report("Maya", 8, 9, 7) when the function is defined as function report(student, ...marks)',
      headers: ['Parameter', 'What it gets', 'Why'],
      rows: [
        ['student', '"Maya"', 'Normal parameters fill up first, from the left.'],
        ['...marks', '[8, 9, 7]', 'The rest parameter gathers everything left over into an array.']
      ]
    },
    {
      type: 'compare',
      caption: 'Same three dots, opposite jobs',
      columns: [
        {
          title: 'Spread (unpacks)',
          emoji: '📤',
          points: [
            'Array → separate values',
            'Used when **calling** a function: `Math.max(...marks)`',
            'Used when **building** arrays or objects: `[...a, ...b]`',
            'Like tipping a basket out'
          ]
        },
        {
          title: 'Rest (packs)',
          emoji: '📥',
          points: [
            'Separate values → array',
            'Used when **defining** a function: `function total(...marks)`',
            'Used on the **left** of `=`: `const [a, ...others] = list;`',
            'Like scooping things into a folder'
          ]
        }
      ]
    }
  ],
  syntax: {
    code: `function name(...items) { }                 // items = an array of ALL the arguments
function name(first, ...others) { }         // first gets one value, others gets the rest
const [head, ...tail] = someArray;          // rest in array destructuring
const { key, ...remaining } = someObject;   // rest in object destructuring`,
    notes: [
      'A rest parameter is always a real array, even when it is empty: `[]`.',
      'It must be the **last** parameter, and a function can only have one.',
      'Rest **packs** values into an array. Spread **unpacks** an array into values.',
      'Dots in a parameter list, or on the left of `=`, are rest. Anywhere else, they are spread.'
    ]
  },
  example: {
    title: 'Adding up school marks',
    code: `function total(...marks) {
  let sum = 0;
  for (const mark of marks) {
    sum += mark;
  }
  return sum;
}

console.log(total(8, 6));
console.log(total(7, 9, 10, 4));
console.log(total());

function report(student, ...marks) {
  const average = total(...marks) / marks.length;
  return \`\${student}: \${marks.length} tests, average \${average}\`;
}

console.log(report("Maya", 8, 9, 7));
console.log(report("Leo", 10, 7));

const [best, ...others] = [19, 15, 12, 11];
console.log(best, others);`,
    output: `14
30
0
Maya: 3 tests, average 8
Leo: 2 tests, average 8.5
19 [15, 12, 11]`
  },
  lineByLine: [
    { code: 'function total(...marks) {', explain: 'The dots in the parameter list make `marks` a **rest parameter**. However many arguments are passed in, they are all gathered into one array called `marks`.' },
    { code: 'for (const mark of marks) {', explain: '`marks` is a real array, so we can loop through it with `for...of` and add each mark to `sum`.' },
    { code: 'console.log(total());', explain: 'No arguments at all, so `marks` is an empty array `[]`. The loop runs zero times, and `sum` stays 0.' },
    { code: 'function report(student, ...marks) {', explain: 'The first argument goes into the normal parameter `student`. Every argument after it is gathered into `marks`. For `report("Maya", 8, 9, 7)`, student is "Maya" and marks is `[8, 9, 7]`.' },
    { code: 'const average = total(...marks) / marks.length;', explain: 'Here the dots are **spread**, because they are in a function call. They unpack `marks` back into separate values, `total(8, 9, 7)`, and `total` gathers them up again. Same dots, opposite jobs.' },
    { code: 'const [best, ...others] = [19, 15, 12, 11];', explain: 'Rest in destructuring: `best` takes the first item (19), and `...others` gathers everything left over into a new array, `[15, 12, 11]`.' }
  ],
  mistakes: [
    {
      title: 'Putting the rest parameter first',
      wrong: `function report(...marks, student) {
  return \`\${student} sat \${marks.length} tests\`;
}`,
      right: `function report(student, ...marks) {
  return \`\${student} sat \${marks.length} tests\`;
}`,
      why: 'A rest parameter takes **everything** that is left, so nothing could ever come after it. JavaScript refuses to run the code and shows *SyntaxError: Rest parameter must be last formal parameter*. Normal parameters first, rest parameter last.'
    },
    {
      title: 'Passing a whole array to a rest parameter',
      wrong: `function total(...marks) {
  let sum = 0;
  for (const mark of marks) {
    sum += mark;
  }
  return sum;
}
const termMarks = [8, 6];
console.log(total(termMarks));`,
      right: `function total(...marks) {
  let sum = 0;
  for (const mark of marks) {
    sum += mark;
  }
  return sum;
}
const termMarks = [8, 6];
console.log(total(...termMarks));`,
      why: 'The wrong version prints the strange text *08,6*. One argument was passed (the whole array), so `marks` becomes `[[8, 6]]`: an array holding one array. Then `0 + [8, 6]` turns the array into the text "8,6" and joins it on. Spread the array in the call, `total(...termMarks)`, so the function receives 8 and 6 separately and prints 14.'
    },
    {
      title: 'Forgetting the dots',
      wrong: `function countMarks(marks) {
  return marks.length;
}
console.log(countMarks(8, 6, 9));`,
      right: `function countMarks(...marks) {
  return marks.length;
}
console.log(countMarks(8, 6, 9));`,
      why: 'Without the dots, `marks` is a normal parameter that only receives the first argument, the number 8. Numbers have no length, so the wrong version prints `undefined`. With the dots, all three arguments are gathered into an array and it prints 3.'
    },
    {
      title: 'Putting a rest element in the middle of destructuring',
      wrong: `const marks = [19, 15, 12, 11];
const [...others, last] = marks;`,
      right: `const marks = [19, 15, 12, 11];
const [first, ...others] = marks;`,
      why: 'Just like in a parameter list, the rest part must come **last** in destructuring: *SyntaxError: Rest element must be last element*. To get the last item, use `marks[marks.length - 1]` instead.'
    }
  ],
  teacher: {
    overview: 'A rest parameter means **"gather the rest into an array"**. The hard part is not the idea but the look: it is the same three dots as spread. The "aha" to aim for is *same dots, opposite direction*. Spread unpacks an array into values, rest packs values into an array, and the position of the dots tells you which is which.',
    script: [
      'Before the screen: get a folder or tray and a pile of paper "test sheets" with marks written on them (8, 6, 9, 7, 10).',
      'Say: "Last lesson the dots tipped things OUT of a basket. Today the same dots scoop things IN."',
      'Hand a student two sheets, then four sheets, then none, saying "put them all in the folder" each time. Ask: "Did the folder care how many there were?" (No.) Say: "A rest parameter is a folder that collects all the arguments into one array."',
      'Show `function total(...marks)`. Temporarily add `console.log(marks);` as its first line and call it with 2, 4 and 0 numbers so they can SEE the arrays being made.',
      'Show `report(student, ...marks)` and act it out: the first sheet goes into the "student" hand, and the rest go into the folder.',
      'Draw a two-column table: SPREAD (unpacks, in calls and new arrays) vs REST (packs, in parameter lists and on the left of `=`). Point at `total(...marks)` inside `report` and ask which one it is. (Spread, because it is in a function call.)',
      'Show the destructuring line `const [best, ...others] = …` and ask them to predict both values before you run it.',
      'Show mistake 2 (passing an array). Let them puzzle over *08,6* for a minute, then work out the reason together. Then give 15 minutes of practice and the quiz.'
    ],
    questionsToAsk: [
      'In `function f(...nums)`, what is nums when you call `f(4, 5)`? ([4, 5], an array.)',
      'What is nums if you call `f()` with nothing? (An empty array, [].)',
      'Why must the rest parameter be the last one? (It takes everything that is left, so nothing could come after it.)',
      'In `total(...marks)`, are the dots rest or spread? (Spread, because they are in a function call, unpacking the array.)',
      'In `const [a, ...b] = [1, 2, 3];`, what is b? ([2, 3].)'
    ],
    watchFor: [
      'Confusing rest and spread. Keep asking: "Are the dots packing or unpacking here?"',
      'Passing an array to a rest function instead of separate values, or forgetting to spread it in the call.',
      'Putting the rest parameter first because "it is the most important one".',
      'Dividing by `marks.length` when there are no marks, which gives `NaN` (0 divided by 0). A good moment to recap `if`.'
    ],
    explorerTips: 'Use the physical folder every time. Practise rest parameters on their own (`...marks`) before mixing them with a normal parameter. Have them add `console.log(marks)` inside every function so they can see the array appear. Leave object rest for another day.',
    challengerTips: 'Show object rest for removing properties and the one-line arrow function that uses rest AND spread (see the challenger section). Ask them to explain exactly why `0 + [5, 6]` gives "05,6". Then set the report-card challenge, including the "no marks yet" case.'
  },
  explorer: {
    analogy: 'Picture the **classroom door** in the morning. The first pupil through the door hands the teacher the register. Everyone after that drops their homework into one big box labelled **"the rest"**. It does not matter if 3 or 30 pupils come in: the box holds all their homework, in the order they arrived.\n\n- `function collect(register, ...homework)`: register gets the first thing, and homework is the box.\n- The box is a real array, so you can count it with `homework.length`.\n- If nobody else comes in, the box is simply empty: `[]`.'
  },
  challenger: {
    deeper: 'Before rest parameters existed, functions used a special built-in thing called `arguments` to reach extra values. It looks like an array but is not a real one (it has no `forEach`), and arrow functions do not have it at all. Rest parameters replaced it: they are real arrays and work in every kind of function.\n\nObject rest is a neat way to make a copy **without** certain properties. `const { first, year, ...marks } = student;` pulls out first and year, and gathers every other property into a brand-new object. The original is not changed.\n\nYou can even use rest and spread in the **same line**: `(...nums) => Math.max(...nums)` gathers the arguments into an array, then spreads them straight back out for `Math.max`.',
    code: `const student = { first: "Priya", year: 8, maths: 18, art: 20 };
const { first, year, ...marks } = student;
console.log(first, year);
console.log(marks);

const biggest = (...nums) => Math.max(...nums);
console.log(biggest(4, 19, 7));`,
    output: `Priya 8
{ maths: 18, art: 20 }
19`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'In `function f(...nums)`, what is `nums` when you call `f(3, 5, 7)`?',
      options: ['15', '3', '[3, 5, 7]', 'undefined'],
      answer: 2,
      hints: ['A rest parameter does not add anything up.', 'It gathers the arguments into one… what?'],
      solution: '`nums` is the array `[3, 5, 7]`. A rest parameter gathers every argument into a real array. It does not add them up. You would need a loop for that.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What will this code print?',
      code: `function countMarks(...marks) {
  return marks.length;
}
console.log(countMarks(9, 4, 7, 10));
console.log(countMarks());`,
      answer: '4\n0',
      hints: ['How many arguments are in the first call?', 'With no arguments, the rest parameter is an empty array. What is the length of `[]`?'],
      solution: 'It prints **4** and then **0**. In the first call, `marks` is `[9, 4, 7, 10]`, which has 4 items. In the second call, `marks` is an empty array, so its length is 0.'
    },
    {
      id: 'p3', type: 'predict',
      q: 'What does this print?',
      code: `function register(teacher, ...pupils) {
  console.log(teacher, pupils);
}
register("Mr Haddad", "Sam", "Mei");`,
      options: ['Mr Haddad ["Sam", "Mei"]', '["Mr Haddad", "Sam", "Mei"]', 'Mr Haddad Sam', 'Mr Haddad Sam Mei'],
      answer: 0,
      hints: ['The normal parameter `teacher` takes the first argument.', 'The rest parameter gathers what is left into an array, and arrays print with square brackets.'],
      solution: 'It prints **Mr Haddad ["Sam", "Mei"]**. `teacher` gets the first argument, a plain string. `pupils` gathers the remaining two into an array, which the console shows with brackets and quotes.'
    },
    {
      id: 'p4', type: 'fill',
      q: 'Fill in both blanks with the same three characters. One will be rest and the other will be spread!',
      code: `function highest(___marks) {
  return Math.max(___marks);
}
console.log(highest(12, 19, 15));`,
      blanks: [['...'], ['...']],
      output: '19',
      hints: ['The first blank is in a parameter list: it needs to gather the arguments into an array.', '`Math.max` wants separate numbers, not an array.'],
      solution: 'Both blanks are `...`. In the parameter list they are **rest**, gathering 12, 19 and 15 into the array `marks`. In the `Math.max` call they are **spread**, unpacking the array back into separate numbers. The function returns 19.'
    },
    {
      id: 'p5', type: 'error',
      q: 'This code will not even run. What is wrong?',
      code: `function addMarks(...marks, student) {
  let sum = 0;
  for (const mark of marks) {
    sum += mark;
  }
  return \`\${student} scored \${sum}\`;
}
console.log(addMarks(5, 8, "Zara"));`,
      options: [
        '`sum` must be declared with `const`.',
        'A rest parameter must be the LAST parameter, so `student` must come first in the definition and in the call.',
        'Rest parameters cannot be used in a `for...of` loop.',
        'A function cannot return a template literal.'
      ],
      answer: 1,
      solutionCode: `function addMarks(student, ...marks) {
  let sum = 0;
  for (const mark of marks) {
    sum += mark;
  }
  return \`\${student} scored \${sum}\`;
}
console.log(addMarks("Zara", 5, 8));`,
      output: 'Zara scored 13',
      hints: ['Read the first line slowly. Where is the rest parameter?', 'If the rest parameter takes everything left over, what would be left for `student`?'],
      solution: 'A rest parameter must be last, otherwise JavaScript gives a SyntaxError. Move `student` to the front of the parameter list, and pass the name first when calling: `addMarks("Zara", 5, 8)` prints *Zara scored 13*.'
    },
    {
      id: 'p6', type: 'tf',
      q: 'True or false: rest and spread both use three dots, but rest gathers values into an array while spread unpacks an array into separate values.',
      answer: true,
      hints: ['Think of the folder (scooping in) and the basket (tipping out).'],
      solution: '**True.** Same dots, opposite jobs. Rest appears in parameter lists and on the left of `=`, and it packs values into an array. Spread appears in function calls and new arrays or objects, and it unpacks.'
    },
    {
      id: 'p7', type: 'code',
      q: 'Write a function `average(...marks)` that returns the average (mean) of however many marks it is given.',
      starter: 'function average(...marks) {\n  // add up the marks, then divide by how many there are\n}\n',
      solutionCode: `function average(...marks) {
  let sum = 0;
  for (const mark of marks) {
    sum += mark;
  }
  return sum / marks.length;
}`,
      check: {
        tests: 'console.log(average(6, 8, 10));\nconsole.log(average(15, 20));',
        output: '8\n17.5'
      },
      hints: ['Start a `sum` at 0 and loop through `marks`, adding each one.', 'The average is the sum divided by `marks.length`.'],
      solution: 'Loop through the `marks` array adding each mark to `sum`, then return `sum / marks.length`. (6 + 8 + 10) ÷ 3 = 8, and (15 + 20) ÷ 2 = 17.5. It works for any number of marks because the rest parameter gathers them all.'
    },
    {
      id: 'p8', type: 'predict', track: 'explorer',
      q: 'What does this print?',
      code: `function showAll(...things) {
  console.log(things);
}
showAll("pen", "ruler");`,
      answer: '["pen", "ruler"]',
      hints: ['The rest parameter makes an array. How does the console show an array of strings?'],
      solution: 'It prints `["pen", "ruler"]`. The two arguments are gathered into one array, and the console shows arrays with square brackets and strings inside them with double quotes.'
    },
    {
      id: 'p9', type: 'code', track: 'explorer',
      q: 'Write a function `listSubjects(...subjects)` that prints how many subjects there are and lists them, like: *You have 3 subjects: maths, art, music*',
      starter: 'function listSubjects(...subjects) {\n  // print the count and the list with ONE template literal\n}\n',
      solutionCode: `function listSubjects(...subjects) {
  console.log(\`You have \${subjects.length} subjects: \${subjects.join(", ")}\`);
}`,
      check: {
        tests: 'listSubjects("maths", "art", "music");\nlistSubjects("science", "PE");',
        output: 'You have 3 subjects: maths, art, music\nYou have 2 subjects: science, PE'
      },
      hints: ['`subjects` is an array, so `subjects.length` counts them.', '`subjects.join(", ")` turns the array into one string with commas and spaces.'],
      solution: 'Use `\${subjects.length}` for the count and `\${subjects.join(", ")}` for the list, inside one template literal. Because `subjects` is a rest parameter, the function works with any number of subjects.'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger',
      q: 'Tricky! What is printed?',
      code: `function total(...marks) {
  let sum = 0;
  marks.forEach((m) => {
    sum += m;
  });
  return sum;
}
const termMarks = [5, 6];
console.log(total(termMarks));
console.log(total(...termMarks));`,
      answer: '05,6\n11',
      hints: ['In the first call, ONE argument is passed. What is `marks`?', 'What happens when you use `+` with a number and an array? The array is turned into text first.'],
      solution: 'It prints **05,6** and then **11**. In the first call the whole array is one argument, so `marks` is `[[5, 6]]`, and the loop does `0 + [5, 6]`. JavaScript turns the array into the text "5,6" and joins it to 0, giving "05,6". In the second call, spread passes 5 and 6 separately, so the sum is 11.'
    },
    {
      id: 'p11', type: 'code', track: 'challenger',
      q: 'Write a function `passCount(passMark, ...marks)` that returns how many of the marks are **at least** `passMark`.',
      starter: 'function passCount(passMark, ...marks) {\n  // count the marks that are >= passMark\n}\n',
      solutionCode: `function passCount(passMark, ...marks) {
  let count = 0;
  for (const mark of marks) {
    if (mark >= passMark) {
      count++;
    }
  }
  return count;
}`,
      check: {
        tests: 'console.log(passCount(10, 12, 8, 15, 10));\nconsole.log(passCount(50));',
        output: '3\n0'
      },
      hints: ['The first argument goes into `passMark`. Every argument after it is gathered into `marks`.', 'Loop through `marks` and add 1 to a counter whenever `mark >= passMark`.'],
      solution: '`passMark` takes the first argument and `marks` gathers the rest. Loop through the marks and count those that are `>=` the pass mark: 12, 15 and 10 pass, so the answer is 3. With no marks at all, the loop never runs and the count stays 0.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Report card.** Write a function `reportCard(student, ...marks)` that returns a five-line report like this (one template literal):\n\n`Report for Amir`\n`Tests taken: 4`\n`Total: 61`\n`Best: 19`\n`Average: 15.25`\n\nIf there are no marks at all, it should return *No marks yet for* followed by the name instead.',
    starter: 'function reportCard(/* student, then any number of marks */) {\n  // 1. If there are no marks, return the "No marks yet" message\n  // 2. Add up the marks\n  // 3. Return the five-line report\n}\n',
    solutionCode: `function reportCard(student, ...marks) {
  if (marks.length === 0) {
    return \`No marks yet for \${student}\`;
  }
  let sum = 0;
  for (const mark of marks) {
    sum += mark;
  }
  return \`Report for \${student}
Tests taken: \${marks.length}
Total: \${sum}
Best: \${Math.max(...marks)}
Average: \${sum / marks.length}\`;
}`,
    check: {
      tests: 'console.log(reportCard("Amir", 14, 19, 16, 12));\nconsole.log(reportCard("Zara"));',
      output: 'Report for Amir\nTests taken: 4\nTotal: 61\nBest: 19\nAverage: 15.25\nNo marks yet for Zara'
    },
    hints: [
      'The parameter list is `(student, ...marks)`: a normal parameter first, then the rest parameter.',
      'Check `marks.length === 0` first and return early. Otherwise the average would be 0 ÷ 0, which is `NaN`.',
      'For the best mark, spread the marks into `Math.max`. For the report, press Enter inside the backticks for each new line.'
    ],
    solution: 'The rest parameter gathers every mark into an array, so the function works for any number of tests. An `if` at the start handles the empty case. A loop finds the total, `Math.max(...marks)` uses spread to find the best mark, and `sum / marks.length` gives the average: 61 ÷ 4 = 15.25. One multi-line template literal builds the report.'
  },
  quiz: [
    {
      q: 'What does a rest parameter like `...marks` do?',
      options: [
        'It spreads an array out into separate values',
        'It gathers any number of arguments into one array',
        'It makes the function pause for a rest',
        'It throws away any extra arguments'
      ],
      answer: 1,
      hint: 'Think of the test-paper folder.',
      explain: 'A rest parameter gathers all the remaining arguments into one real array, however many there are.'
    },
    {
      q: 'What does this print?',
      code: 'function count(...items) {\n  return items.length;\n}\nconsole.log(count("a", "b", "c"));',
      options: ['1', '"abc"', 'undefined', '3'],
      answer: 3,
      hint: 'What array does `items` become?',
      explain: '`items` is `["a", "b", "c"]`, which has a length of 3.'
    },
    {
      q: 'Which function definition is allowed?',
      options: ['function f(a, ...b) { }', 'function f(...a, b) { }', 'function f(...a, ...b) { }', 'function f(a...) { }'],
      answer: 0,
      hint: 'One rest parameter only, and where must it go?',
      explain: 'A function can have only one rest parameter, it must be last, and the dots go before the name.'
    },
    {
      q: 'What does this print?',
      code: 'const [first, ...others] = ["Maths", "Art", "PE"];\nconsole.log(others);',
      options: ['Maths', '["Art", "PE"]', '["Maths", "Art", "PE"]', 'PE'],
      answer: 1,
      hint: '`first` takes one item. What is left over?',
      explain: '`first` gets "Maths", and the rest element gathers the remaining items into a new array: `["Art", "PE"]`.'
    },
    {
      q: 'In which line are the dots SPREAD, not rest?',
      options: [
        'function add(...nums) { }',
        'const [a, ...b] = list;',
        'console.log(Math.max(...nums));',
        'const { x, ...others } = obj;'
      ],
      answer: 2,
      hint: 'Rest lives in parameter lists and on the left of `=`.',
      explain: 'In a function **call**, the dots unpack an array into separate values, so that is spread. The other three lines gather values, so they are all rest.'
    }
  ],
  flashcards: [
    { front: 'What is a rest parameter?', back: 'A last parameter written `...name` that gathers all the remaining arguments into an array.' },
    { front: 'What is the rest parameter if no extra arguments are passed?', back: 'An empty array: `[]`.' },
    { front: 'Rest vs spread?', back: 'Same dots, opposite jobs: rest PACKS values into an array; spread UNPACKS an array into values.' },
    { front: 'Where must the rest parameter go?', back: 'Last. A function can have only one.' },
    { front: 'What does `const [a, ...b] = [1, 2, 3];` give?', back: 'a is 1 and b is [2, 3].' }
  ],
  summary: [
    'A **rest parameter** (`...marks`) lets a function accept any number of arguments.',
    'It gathers them into a **real array**, so you can use `.length`, loops and `forEach` on it.',
    'Normal parameters fill up first. The rest parameter must be **last**, and there can be only one.',
    '**Same dots, opposite jobs:** rest packs values into an array, and spread unpacks an array into values.',
    'Rest also works in destructuring: `const [best, ...others] = list;` and `const { a, ...rest } = obj;`.'
  ]
});
