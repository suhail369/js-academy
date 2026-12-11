JSA.lesson({
  id: 'l9-9',
  title: 'JSON',
  objectives: [
    'Explain what JSON is: a **text format** for saving and sharing data.',
    'Turn objects and arrays into JSON text with `JSON.stringify()`, including neat 2-space pretty printing.',
    'Turn JSON text back into real data with `JSON.parse()`.',
    'Follow the JSON rules: double quotes, and no functions, `undefined`, comments or trailing commas.',
    'Catch broken JSON with try/catch.'
  ],
  explanation: [
    'Objects and arrays live in your program\'s **memory**. When the page closes, they vanish. To save data in a file, keep it for next time, or send it across the internet, we first have to turn it into **text**. **JSON** (say "Jay-son") is the world\'s most popular text format for data. It stands for **JavaScript Object Notation**, and almost every app and website uses it.',
    'JSON text looks a lot like a JavaScript object, but it is **just a string** of characters, and it has stricter rules: every **key** must be in double quotes, every **string** must use double quotes, and the only values allowed are strings, numbers, `true`/`false`, `null`, arrays and objects. No functions, no `undefined`, no comments and no comma after the last item.',
    '`JSON.stringify(data)` packs real data into JSON text. Programmers call this *serialising* the data. The result is always a **string**, all on one line with no spaces, which is perfect for computers.',
    'For humans, add two extra arguments: `JSON.stringify(data, null, 2)`. This **pretty-prints** the text: every property goes on its own line, indented by **2 spaces**, and arrays are spread out one item per line. The `null` in the middle is a slot for an optional filter that we don\'t need, so we leave it empty.',
    '`JSON.parse(text)` does the opposite: it unpacks JSON text back into real objects and arrays, so dot notation and indexes work again. This is called **parsing**. Numbers come back as numbers and `true` comes back as `true`.',
    'If the text breaks the rules (single quotes, a missing quote, a trailing comma…), `JSON.parse` **throws** a `SyntaxError`. Text from outside your program, like a file, a user or the internet, might be broken, so wrap `JSON.parse` in **try/catch** from the last lesson.'
  ],
  keyTerms: [
    { term: 'JSON', meaning: 'JavaScript Object Notation: a text format for saving and sharing data that almost every language understands.' },
    { term: 'JSON.stringify()', meaning: 'Turns real data (objects, arrays, numbers…) into JSON text, a string.' },
    { term: 'JSON.parse()', meaning: 'Turns JSON text back into real data that your program can use.' },
    { term: 'pretty-print', meaning: 'To format text neatly, one item per line with indentation, so humans can read it easily.' },
    { term: 'parse', meaning: 'To read text and work out the data it describes.' }
  ],
  realLife: {
    emoji: '📦',
    title: 'Flat-pack furniture',
    text: 'In a furniture shop the wardrobe is built and ready to use. To get it to your house, it is taken apart and **packed flat** into a box: easy to carry, store and post. At home you open the box and **build it again**. `JSON.stringify()` is the packing: it turns your data into flat text that can be saved or sent anywhere. `JSON.parse()` is the building: it turns the text back into a real object you can use. And just like you can\'t hang clothes in a flat-pack box, you can\'t use `.level` on JSON text until you parse it!'
  },
  visual: [
    {
      type: 'steps',
      caption: 'The round trip: data → text → data',
      items: [
        { title: 'Real data in memory', text: 'An object like `{ player: "Lina", level: 7 }`. You can use `save.level`, but it vanishes when the page closes.' },
        { title: 'JSON.stringify(save)', text: 'Packs it into JSON **text**: `{"player":"Lina","level":7}`. It is now a string.' },
        { title: 'Saved or sent', text: 'Text can travel anywhere: into a file, into storage, or across the internet to another computer.' },
        { title: 'JSON.parse(text)', text: 'Unpacks the text into a brand-new real object, so `loaded.level` works again.' }
      ]
    },
    {
      type: 'compare',
      caption: 'A JavaScript object vs JSON text',
      columns: [
        { title: 'JavaScript object', emoji: '🧠', points: ['Lives in the program\'s memory', 'Keys usually have no quotes: { level: 7 }', 'Strings can use double or single quotes', 'Can hold functions and undefined', 'Use it with dot notation: save.level'] },
        { title: 'JSON text', emoji: '📄', points: ['Is just a string of characters', 'Keys MUST have double quotes: {"level": 7}', 'Strings MUST use double quotes', 'Only strings, numbers, true/false, null, arrays and objects', 'No functions, undefined, comments or trailing commas'] }
      ]
    }
  ],
  syntax: {
    code: 'JSON.stringify(data)            // real data → JSON text (one line)\nJSON.stringify(data, null, 2)   // real data → neat JSON text, 2-space indents\nJSON.parse(text)                // JSON text → real data',
    notes: [
      '`JSON.stringify` always gives back a **string**.',
      '`JSON.parse` needs **valid** JSON text, or it throws a `SyntaxError`.',
      'In JSON, keys and strings must use **double quotes**. That is why we often wrap JSON text in **single** quotes in our code: `\'{"name": "Sam"}\'`. The outside quotes are just JavaScript saying "this is a string", and they don\'t clash with the double quotes inside.',
      'Allowed in JSON: strings, numbers, `true`/`false`, `null`, arrays and objects. Not allowed: functions, `undefined`, comments and trailing commas.'
    ]
  },
  example: {
    title: 'A game save file',
    code: `const save = {
  player: "Lina",
  level: 7,
  coins: 350,
  inventory: ["sword", "map"],
  hardMode: false
};

// Pack it into JSON text
const text = JSON.stringify(save);
console.log(text);
console.log(typeof text);

// Pack it again, neatly, with 2-space indentation
const pretty = JSON.stringify(save, null, 2);
console.log(pretty);

// Unpack the text back into a real object
const loaded = JSON.parse(text);
console.log(loaded.inventory[1]);
console.log(typeof loaded);

// Broken text makes JSON.parse throw, so we catch it
try {
  JSON.parse("{player: Lina}");
} catch (error) {
  console.log("Save file is broken:", error.name);
}`,
    output: `{"player":"Lina","level":7,"coins":350,"inventory":["sword","map"],"hardMode":false}
string
{
  "player": "Lina",
  "level": 7,
  "coins": 350,
  "inventory": [
    "sword",
    "map"
  ],
  "hardMode": false
}
map
object
Save file is broken: SyntaxError`
  },
  lineByLine: [
    { code: 'const text = JSON.stringify(save);', explain: 'Packs the whole object into one line of JSON text. Look at the output: every key now has double quotes, and there are no spaces at all.' },
    { code: 'console.log(typeof text);', explain: 'Proof that it is text: `string`. You can no longer write `text.level`. It is just a row of characters that *looks* like an object.' },
    { code: 'const pretty = JSON.stringify(save, null, 2);', explain: 'The same data, pretty-printed. Each property is on its own line, indented by **2 spaces**. Even the `inventory` array is spread out, one item per line, indented by 4 spaces because it is one level deeper. `null` means "no filter".' },
    { code: 'const loaded = JSON.parse(text);', explain: 'Unpacks the text into a brand-new object. Now dot notation and indexes work again.' },
    { code: 'console.log(loaded.inventory[1]);', explain: '`inventory` is a real array again, so item 1 is `map`.' },
    { code: 'console.log(typeof loaded);', explain: '`object`: parse turned the text back into real data.' },
    { code: 'JSON.parse("{player: Lina}");', explain: 'This text breaks the rules (no double quotes around `player` or `Lina`), so JSON.parse throws a **SyntaxError**. Our catch prints its `name` instead of crashing. (We print `error.name` because each browser words the `message` differently.)' }
  ],
  mistakes: [
    {
      title: 'Writing JSON like a JavaScript object',
      wrong: `const text = "{name: 'Sam', age: 12}";
const data = JSON.parse(text); // SyntaxError!`,
      right: `const text = '{"name": "Sam", "age": 12}';
const data = JSON.parse(text);
console.log(data.name); // Sam`,
      why: 'JSON is stricter than JavaScript. Every key needs double quotes, and strings must use double quotes too. `{name: \'Sam\'}` is fine as a JavaScript object, but it is **not** valid JSON, so JSON.parse throws a SyntaxError.'
    },
    {
      title: 'Forgetting to parse the text',
      wrong: `const text = '{"score": 10}';
console.log(text.score); // undefined`,
      right: `const text = '{"score": 10}';
const data = JSON.parse(text);
console.log(data.score); // 10`,
      why: 'JSON text is just a string of characters. A string has no `score` property, so you get `undefined`. Parse it first to turn it into a real object.'
    },
    {
      title: 'Expecting functions and undefined to survive',
      wrong: `const pet = {
  name: "Biscuit",
  nickname: undefined,
  speak: function () {
    return "Woof";
  }
};
const copy = JSON.parse(JSON.stringify(pet));
console.log(copy.speak()); // TypeError!`,
      right: `const pet = { name: "Biscuit", sound: "Woof" };
const copy = JSON.parse(JSON.stringify(pet));
console.log(copy.sound); // Woof`,
      why: 'JSON can only store plain data. JSON.stringify quietly **leaves out** properties whose value is a function or `undefined`, so after the round trip `copy.speak` does not exist and calling it crashes. Store data (like the sound) as a normal value instead.'
    },
    {
      title: 'A comma after the last item',
      wrong: `const text = '{"fruit": "mango", "size": "large",}';
const order = JSON.parse(text); // SyntaxError!`,
      right: `const text = '{"fruit": "mango", "size": "large"}';
const order = JSON.parse(text);`,
      why: 'JavaScript forgives a comma after the last item in an object or array, but JSON does not. One extra comma makes the whole text invalid.'
    }
  ],
  teacher: {
    overview: 'The big idea: data inside a program cannot be saved or sent until it becomes **text**, and JSON is the world\'s favourite text format for data. `JSON.stringify` packs data into text; `JSON.parse` unpacks it. The "aha": **JSON text looks like an object but is just a string**, and `typeof` proves it. This lesson sets up the next one (local storage), which can only store text.',
    script: [
      'Ask: "How would you post a LEGO model to a friend in another country?" (Take it apart, pack it flat, include instructions.) Say: "JSON is how programs flat-pack their data so it can be saved or sent."',
      'Write `{ player: "Lina", level: 7 }` on paper. Underneath, write the JSON version: `{"player":"Lina","level":7}`. Ask them to spot the differences (double quotes on the keys, no spaces).',
      'Run the example. Pause at `typeof text` and say: "It LOOKS like an object, but it is a string, just characters."',
      'Point at the pretty-printed output and count the 2-space indents together. Ask: "Why would humans prefer this version?" (Easier to read.) "Does the computer care?" (No, it is the same data.)',
      'Show mistake 1 live: parse text with single quotes inside and watch the SyntaxError. Fix it together.',
      'Point out the try/catch at the end of the example: "Last lesson\'s skill is useful already! Data from outside might be broken."',
      'Memory trick: "stringify makes a **string**; parse **p**ulls it a**p**art into real data."',
      'Practice questions, then the game-save challenge. Ask: "Where might a real game keep this text?" (In a file, or in the browser\'s storage, which is the next lesson.)'
    ],
    questionsToAsk: [
      'What type of value does JSON.stringify give back? (A string.)',
      'What does JSON.parse do? (Turns JSON text back into real objects/arrays.)',
      'Name two rules JSON has that JavaScript objects do not. (Double quotes on keys and strings; no functions, undefined, comments or trailing commas.)',
      'What do the `null` and `2` do in `JSON.stringify(data, null, 2)`? (null: no filter; 2: put items on separate lines, indented by 2 spaces.)',
      'What happens if you parse broken JSON? (It throws a SyntaxError, so use try/catch.)'
    ],
    watchFor: [
      'Thinking JSON text is an object just because it looks like one.',
      'Single quotes, or missing quotes, on keys and strings inside JSON text.',
      'Mixing up stringify and parse.',
      'Expecting functions or `undefined` values to survive a stringify/parse round trip.'
    ],
    explorerTips: 'Use the flat-pack idea all the time: stringify = pack into the box, parse = build it again. Paper activity: write a small object on one card and its JSON version on another, then check each rule (double quotes on keys? double quotes on strings? no trailing comma?). Keep objects small (2–3 properties) until the quotes feel natural.',
    challengerTips: 'Explore what stringify does with arrays containing `undefined` (it becomes `null`) and nested objects. Show that `JSON.parse(JSON.stringify(data))` makes a deep copy of plain data. Ask them to write a `safeParse(text)` helper with try/catch (practice p11) and then extend it with a fallback value parameter.'
  },
  explorer: {
    analogy: 'Think of a **letter** you post to a pen pal.\n\n- In your head you have a whole picture of your pet: name, age, favourite toy. That is the **real object**.\n- You can\'t post your thoughts, so you **write them down** in a careful, agreed way: that is `JSON.stringify()`. Now it is just text on paper.\n- Your pen pal **reads** the letter and builds the same picture in their head: that is `JSON.parse()`.\n- If you scribble or break the writing rules, your pen pal can\'t read it: that is a `SyntaxError`!'
  },
  challenger: {
    deeper: 'JSON.stringify has some surprising rules. Inside an **object**, properties whose value is a function or `undefined` are simply left out. Inside an **array** they can\'t be left out (that would shift the positions of the other items), so they become `null` instead.\n\nA neat trick: `JSON.parse(JSON.stringify(data))` makes a **deep copy** of plain data: a completely separate copy, even of nested arrays and objects. (Spread `...` only copies the top level, so nested arrays are still shared.) It only works for JSON-safe data, so functions are lost.\n\nWhy is JSON everywhere? It is simple, humans can read it, and almost every programming language (Python, Java, C#, Swift…) can read and write it. When an app asks a weather server for today\'s forecast, the answer usually arrives as JSON text.',
    code: `const robot = {
  name: "Bolt",
  battery: undefined,
  beep: function () {
    return "beep";
  },
  parts: [1, undefined, 3]
};
console.log(JSON.stringify(robot));

const original = { team: "Owls", players: ["Ana", "Ben"] };
const copy = JSON.parse(JSON.stringify(original));
copy.players.push("Cai");
console.log(original.players);
console.log(copy.players);`,
    output: `{"name":"Bolt","parts":[1,null,3]}
["Ana", "Ben"]
["Ana", "Ben", "Cai"]`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'What type of value does `JSON.stringify()` give back?',
      options: ['An object', 'An array', 'A string of text', 'A number'],
      answer: 2,
      hints: ['The name has a clue in it: string-ify.'],
      solution: '**A string.** JSON.stringify always turns data into JSON *text*, which is a string. That is what makes it possible to save or send.'
    },
    {
      id: 'p2', type: 'predict',
      q: 'What does this print?',
      code: `console.log(JSON.stringify({ team: "Owls", wins: 4 }));`,
      options: ['{ team: "Owls", wins: 4 }', '{"team":"Owls","wins":4}', "{'team':'Owls','wins':4}", '[object Object]'],
      answer: 1,
      hints: ['JSON keys must have quotes. Which kind?', 'Without the `null, 2` arguments, there are no spaces.'],
      solution: 'It prints `{"team":"Owls","wins":4}`: double quotes around every key and string, and no spaces, because we didn\'t ask for pretty printing.'
    },
    {
      id: 'p3', type: 'predict',
      q: 'What does this print?',
      code: `const text = '{"pet": "tortoise", "age": 52}';
const data = JSON.parse(text);
console.log(data.age + 1);`,
      answer: '53',
      hints: ['After parsing, is `age` a number or text?', 'If it were text, `+ 1` would join instead of add.'],
      solution: 'It prints **53**. JSON.parse turns `52` back into a real **number**, so `52 + 1` is 53. (If it were still text you would get "521".)'
    },
    {
      id: 'p4', type: 'fill',
      q: 'Fill in the blanks to pretty-print the scores with **2-space** indentation.',
      code: `const scores = { maths: 9, art: 7 };
const text = JSON.___(scores, null, ___);
console.log(text);`,
      blanks: [['stringify'], ['2']],
      output: '{\n  "maths": 9,\n  "art": 7\n}',
      hints: ['Which method turns data into text?', 'The last argument is the number of spaces to indent by.'],
      solution: '`JSON.stringify(scores, null, 2)` puts each property on its own line, indented by 2 spaces:\n- `{`\n- `  "maths": 9,`\n- `  "art": 7`\n- `}`'
    },
    {
      id: 'p5', type: 'error',
      q: 'Amir\'s smoothie order will not load. JSON.parse throws a SyntaxError. Why?',
      code: `const text = "{'fruit': 'mango', 'size': 'large'}";
const order = JSON.parse(text);
console.log(order.fruit);`,
      options: [
        'JSON.parse only works on numbers.',
        'JSON needs double quotes around keys and strings, not single quotes.',
        'The text has to be stringified twice first.',
        '`order.fruit` should be written `order[fruit]`.'
      ],
      answer: 1,
      solutionCode: `const text = '{"fruit": "mango", "size": "large"}';
const order = JSON.parse(text);
console.log(order.fruit);`,
      output: 'mango',
      hints: ['Look at the quotes *inside* the text.', 'Which kind of quotes does JSON insist on?'],
      solution: 'JSON only accepts **double quotes** around keys and strings. Swap them round: single quotes on the outside (for JavaScript) and double quotes inside (for JSON). The fixed code prints **mango**.'
    },
    {
      id: 'p6', type: 'tf',
      q: 'True or false: `JSON.stringify()` keeps functions that are stored inside an object.',
      answer: false,
      hints: ['JSON is a format for plain *data*. Is a function data?'],
      solution: '**False.** JSON can only hold plain data (strings, numbers, true/false, null, arrays, objects). Properties whose value is a function are quietly left out.'
    },
    {
      id: 'p7', type: 'code',
      q: 'Turn the `planet` object into JSON text and print it. Then parse that text into a new object called `copy` and print `copy.moons`.',
      starter: 'const planet = { name: "Zorbon", moons: 3, rings: true };\n\n// 1. Turn planet into JSON text and print it\n\n// 2. Parse the text into copy and print copy.moons\n',
      solutionCode: `const planet = { name: "Zorbon", moons: 3, rings: true };

const text = JSON.stringify(planet);
console.log(text);

const copy = JSON.parse(text);
console.log(copy.moons);`,
      check: { output: '{"name":"Zorbon","moons":3,"rings":true}\n3' },
      hints: ['Step 1 uses `JSON.stringify(planet)`.', 'Step 2 uses `JSON.parse(text)` and then dot notation.'],
      solution: '`JSON.stringify(planet)` gives the text `{"name":"Zorbon","moons":3,"rings":true}`. `JSON.parse(text)` rebuilds a real object, so `copy.moons` is the number **3**.'
    },
    {
      id: 'p8', type: 'mcq', track: 'explorer',
      q: 'Which of these is **valid** JSON?',
      options: ['{name: "Ella"}', "{'name': 'Ella'}", '{"name": "Ella"}', '{"name": "Ella",}'],
      answer: 2,
      hints: ['Check three things: quotes on the key, the kind of quotes, and the last comma.'],
      solution: '`{"name": "Ella"}` is valid: double quotes around the key and the string, and no trailing comma. The first has no quotes on the key, the second uses single quotes, and the last has a comma after the final item.'
    },
    {
      id: 'p9', type: 'predict', track: 'explorer',
      q: 'What does this print?',
      code: `console.log(typeof JSON.stringify([1, 2, 3]));`,
      options: ['object', 'string', 'array', 'number'],
      answer: 1,
      hints: ['What does stringify always make?'],
      solution: 'It prints **string**. Even though we started with an array, JSON.stringify turned it into the text `[1,2,3]`.'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger',
      q: 'What does this print? Think about what JSON does with `undefined` inside an **array**.',
      code: `const kit = ["torch", undefined, { batteries: 2 }];
console.log(JSON.stringify(kit));`,
      answer: '["torch",null,{"batteries":2}]',
      hints: ['In an object, undefined properties are left out. But leaving an item out of an array would shift the positions…', 'So JSON swaps undefined for a value that IS allowed.'],
      solution: 'It prints `["torch",null,{"batteries":2}]`. In an array, `undefined` can\'t just be dropped (that would move the other items), so JSON writes `null` instead. The nested object is turned into JSON too.'
    },
    {
      id: 'p11', type: 'code', track: 'challenger',
      q: 'Write a function `safeParse(text)` that returns the parsed data, or returns `null` if the text is not valid JSON (instead of crashing).',
      starter: 'function safeParse(text) {\n  // Use try/catch around JSON.parse\n}\n',
      solutionCode: `function safeParse(text) {
  try {
    return JSON.parse(text);
  } catch (error) {
    return null;
  }
}`,
      check: {
        output: '{ ok: true }\nnull',
        tests: `console.log(safeParse('{"ok": true}'));
console.log(safeParse("{oops}"));`
      },
      hints: ['Put `return JSON.parse(text);` inside a try block.', 'In the catch block, return `null`.'],
      solution: 'Inside try, `return JSON.parse(text);` gives back the data when the text is valid. If parsing throws a SyntaxError, catch runs and returns `null` instead. So valid text gives `{ ok: true }` and broken text gives `null`, and the program never crashes.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**Level up!** `saveText` is Tariq\'s game save, stored as JSON text. Parse it, then: add 1 to `level`, add 50 to `coins`, and add `"shield"` to the end of `items`. Finally, print the updated save as **pretty JSON with 2-space indentation**.',
    starter: 'const saveText = \'{"player":"Tariq","level":3,"coins":120,"items":["torch"]}\';\n\n// 1. Parse the text into an object\n\n// 2. Level up, add 50 coins, add "shield" to items\n\n// 3. Print it as pretty JSON (2 spaces)\n',
    solutionCode: `const saveText = '{"player":"Tariq","level":3,"coins":120,"items":["torch"]}';

const save = JSON.parse(saveText);

save.level = save.level + 1;
save.coins = save.coins + 50;
save.items.push("shield");

console.log(JSON.stringify(save, null, 2));`,
    check: { output: '{\n  "player": "Tariq",\n  "level": 4,\n  "coins": 170,\n  "items": [\n    "torch",\n    "shield"\n  ]\n}' },
    hints: [
      'You can\'t change text directly. First turn it into an object with `JSON.parse`.',
      'Once it is an object, update it like any other object: `save.level = save.level + 1;` and `save.items.push("shield");`',
      'Pack it back up with `JSON.stringify(save, null, 2)` and print the result.'
    ],
    solution: 'Parse the text into a real object, change it with normal object and array code, then stringify it again with `null, 2` for neat indentation. The level becomes 4, the coins 170, and the items array is spread over its own lines because it is pretty-printed.'
  },
  quiz: [
    {
      q: 'What does JSON stand for?',
      options: ['Java Source Object Network', 'JavaScript Object Notation', 'JavaScript Online Numbers', 'Just Save Our Notes'],
      answer: 1,
      hint: 'It is named after the language it came from and the thing it looks like.',
      explain: 'JSON stands for JavaScript Object Notation, because it looks like JavaScript objects. Today almost every language uses it.'
    },
    {
      q: 'Which method turns JSON text back into a real object?',
      options: ['JSON.stringify()', 'JSON.text()', 'JSON.object()', 'JSON.parse()'],
      answer: 3,
      hint: 'To parse means to read text and work out what it means.',
      explain: '`JSON.parse(text)` reads JSON text and builds real objects and arrays from it.'
    },
    {
      q: 'What does this print?',
      code: 'const t = JSON.stringify([1, 2]);\nconsole.log(t.length);',
      options: ['2', '5', '1', 'undefined'],
      answer: 1,
      hint: 't is not an array any more. What is it, and how many characters does it have?',
      explain: '`t` is the text `[1,2]`, a string of 5 characters: `[`, `1`, `,`, `2`, `]`. So its length is 5.'
    },
    {
      q: 'Which of these is NOT allowed in JSON?',
      options: ['A function', 'A number', 'true', 'An array'],
      answer: 0,
      hint: 'JSON is only for plain data.',
      explain: 'JSON can hold strings, numbers, true/false, null, arrays and objects, but not functions.'
    },
    {
      q: 'Your program receives JSON text from the internet that might be broken. How should you use JSON.parse?',
      options: ['Call it twice to be sure', 'Call JSON.stringify on it first', 'Put it inside try and handle the error in catch', 'Add a comma to the end of the text'],
      answer: 2,
      hint: 'What does JSON.parse do when the text breaks the rules?',
      explain: 'Broken JSON makes JSON.parse throw a SyntaxError. Wrapping it in try/catch lets your program handle it instead of crashing.'
    }
  ],
  flashcards: [
    { front: 'What is JSON?', back: 'A text format for saving and sharing data (JavaScript Object Notation).' },
    { front: 'What does JSON.stringify(data) do?', back: 'Turns real data into JSON text (a string).' },
    { front: 'What does JSON.parse(text) do?', back: 'Turns JSON text back into real data (objects, arrays, numbers…).' },
    { front: 'What does JSON.stringify(data, null, 2) do?', back: 'Makes neat JSON text: one item per line, indented by 2 spaces.' },
    { front: 'What is JSON\'s quote rule?', back: 'Keys and strings must use double quotes.' }
  ],
  summary: [
    '**JSON** is a text format for saving and sharing data. Almost every app and website uses it.',
    '`JSON.stringify(data)` packs data into a string; add `null, 2` for neat, 2-space indented text.',
    '`JSON.parse(text)` unpacks JSON text into real objects and arrays again.',
    'JSON rules: double quotes on keys and strings; no functions, `undefined`, comments or trailing commas.',
    'Broken JSON makes `JSON.parse` throw a SyntaxError, so wrap it in try/catch when the text comes from outside your program.'
  ]
});
