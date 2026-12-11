JSA.lesson({
  id: 'l7-5',
  title: 'Changing Properties',
  objectives: [
    'Update the value of an existing property, including with `+=` and `++`.',
    'Add a brand-new property to an object that already exists.',
    'Remove a property with `delete`.',
    'Explain why a `const` object can still have its properties changed, and check for a key with `in`.'
  ],
  explanation: [
    'Objects are not frozen. Real things change — a car gets refuelled, repainted, drives more miles — so objects let you **update**, **add** and **delete** properties whenever you like.',
    '**Update** a property by assigning a new value to it, just like a variable: `car.colour = "lime green";`. The old value is thrown away. All the shortcuts you know still work: `car.miles += 120;` adds 120, and `car.passengers++;` adds 1.',
    '**Add** a property by assigning to a key that does not exist yet: `car.hasSunroof = true;`. JavaScript sees there is no `hasSunroof` and simply **creates** it. Brackets work too: `car["roof box"] = true;` or `car[part] = true;`.',
    '**Delete** a property with the `delete` keyword: `delete car.hasSunroof;`. The key and its value are both removed. Reading it afterwards gives `undefined`.',
    '**But it is `const`!** `const car = { … }` means the **variable** `car` must always point to the **same object**. You cannot swap in a whole new object (`car = { … }` gives an error). But you **can** change what is inside that object. Think of a garage with a name sign glued on: the sign never changes, but you can repaint the car parked inside.',
    '**Does it have this key?** The `in` operator checks: `"fuel" in car` gives `true` if the object has a `fuel` property and `false` if not. Write the key as a **string**, then `in`, then the object. It is a safe way to check before you read or change something.'
  ],
  keyTerms: [
    { term: 'update', meaning: 'To give an existing property a new value: `car.fuel = 50;`.' },
    { term: 'add a property', meaning: 'To assign to a key that does not exist yet, which creates it: `car.hasSunroof = true;`.' },
    { term: 'delete', meaning: 'A keyword that removes a property (key and value) from an object: `delete car.hasSunroof;`.' },
    { term: 'in operator', meaning: 'Checks whether an object has a key: `"fuel" in car` gives `true` or `false`.' },
    { term: 'reassign', meaning: 'To make a variable hold a completely different value. Not allowed for `const` variables.' }
  ],
  realLife: {
    emoji: '🚗',
    title: 'A car\'s logbook',
    text: 'A family car has a logbook. When the car is **refuelled**, the fuel line is updated. When it is **repainted**, the colour is crossed out and rewritten. When a **sunroof** is fitted, a new line is added. If the sunroof is later removed, that line is **deleted**. Through all of this, the **number plate** stays the same — it is still the same car, just with changed details. A `const` object is like that number plate: always the same car, but the details inside can change.'
  },
  visual: [
    {
      type: 'steps',
      caption: 'The four ways to change a car object',
      items: [
        { title: 'Update', text: '`car.colour = "lime green";` — replace an existing value.' },
        { title: 'Update with maths', text: '`car.miles += 120;` — work out the new value from the old one.' },
        { title: 'Add', text: '`car.hasSunroof = true;` — the key did not exist, so it is created.' },
        { title: 'Delete', text: '`delete car.hasSunroof;` — the key and value are removed.' },
        { title: 'Check', text: '`"hasSunroof" in car` — now gives `false`.' }
      ]
    },
    {
      type: 'object',
      caption: 'The car after the changes: same object, new details.',
      name: 'car',
      props: [
        { key: 'model', value: '"Zoomster 3000"' },
        { key: 'colour', value: '"lime green"' },
        { key: 'fuel', value: '50' },
        { key: 'miles', value: '1620' }
      ]
    }
  ],
  syntax: {
    code: `obj.key = newValue;      // update (or add, if the key is new)
obj.key += 5;            // update using the old value
obj["odd key"] = value;  // add/update with brackets
delete obj.key;          // remove a property
"key" in obj             // true if obj has that key, otherwise false`,
    notes: [
      'Assigning to an existing key **updates** it; assigning to a new key **adds** it.',
      '`delete` removes the key and its value completely.',
      'A `const` object can have its properties changed, but the variable cannot be pointed at a new object.',
      'With `in`, the key goes on the left **in quotes**, and the object on the right.'
    ]
  },
  example: {
    title: 'Upgrading the Zoomster',
    code: `const car = {
  model: "Zoomster 3000",
  colour: "blue",
  fuel: 20,
  miles: 1500
};

car.colour = "lime green";
car.fuel = car.fuel + 30;
car.miles += 120;
car.hasSunroof = true;
console.log(car);

delete car.hasSunroof;
console.log(car);

console.log("fuel" in car);
console.log("hasSunroof" in car);
console.log(car.hasSunroof);`,
    output: `{ model: "Zoomster 3000", colour: "lime green", fuel: 50, miles: 1620, hasSunroof: true }
{ model: "Zoomster 3000", colour: "lime green", fuel: 50, miles: 1620 }
true
false
undefined`
  },
  lineByLine: [
    { code: 'car.colour = "lime green";', explain: '**Update**: `colour` already exists, so its old value `"blue"` is replaced.' },
    { code: 'car.fuel = car.fuel + 30;', explain: 'Read the right side first: the old fuel (20) plus 30 is 50. Then store 50 back into `car.fuel`.' },
    { code: 'car.miles += 120;', explain: 'The shortcut way to do the same kind of update: 1500 + 120 = 1620.' },
    { code: 'car.hasSunroof = true;', explain: '**Add**: there was no `hasSunroof` key, so JavaScript creates it at the end of the object.' },
    { code: 'delete car.hasSunroof;', explain: '**Delete**: the `hasSunroof` key and its value are removed completely.' },
    { code: 'console.log("fuel" in car);', explain: '**Check**: does `car` have a key called `fuel`? Yes, so this prints `true`.' },
    { code: 'console.log("hasSunroof" in car);', explain: 'We deleted it, so this prints `false`.' },
    { code: 'console.log(car.hasSunroof);', explain: 'Reading a property that no longer exists gives `undefined`.' }
  ],
  mistakes: [
    {
      title: 'Trying to replace a const object',
      wrong: `const car = { model: "Zoomster", fuel: 20 };
car = { model: "Zoomster", fuel: 50 };`,
      right: `const car = { model: "Zoomster", fuel: 20 };
car.fuel = 50;`,
      why: '`const` means the variable must keep pointing at the **same** object, so `car = …` gives *TypeError: Assignment to constant variable.* You do not need a new object anyway — just change the property.'
    },
    {
      title: 'A typo adds a new property instead of updating',
      wrong: `car.colur = "red";   // oops: colur
console.log(car.colour);   // still the old colour`,
      right: `car.colour = "red";
console.log(car.colour);   // red`,
      why: 'Assigning to a key that does not exist **creates** it — even a misspelt one. There is no error, so the real `colour` never changes. Always copy key names exactly.'
    },
    {
      title: 'Forgetting the quotes with in',
      wrong: `console.log(fuel in car);`,
      right: `console.log("fuel" in car);`,
      why: 'Without quotes, JavaScript looks for a **variable** called `fuel` and gives *ReferenceError: fuel is not defined*. The key on the left of `in` must be a string.'
    },
    {
      title: 'Thinking undefined deletes a property',
      wrong: `car.fuel = undefined;
console.log("fuel" in car);   // true — still there!`,
      right: `delete car.fuel;
console.log("fuel" in car);   // false`,
      why: 'Setting a value to `undefined` leaves the **key** in the object; it just holds nothing. Only `delete` truly removes the property.'
    }
  ],
  teacher: {
    overview: 'Objects can change: **update**, **add**, **delete**, and **check** with `in`. The conceptual hurdle is `const`: they learned in Level 2 that `const` "cannot change", so they need the garage-and-sign picture — the variable is fixed, the object\'s contents are not.',
    script: [
      'Draw a car logbook on paper (model, colour, fuel, miles). Say: "Cars change. Our objects need to change too."',
      'Cross out the colour and write a new one. Say: "That is an update: `car.colour = "lime green";`." Run that line in the playground.',
      'Ask: "Fuel is 20 and we add 30. How do we write that?" Let them suggest `car.fuel = car.fuel + 30;` and the shortcut `+=`.',
      'Add a new line to the logbook: "Sunroof: yes". Say: "If the key does not exist, JavaScript just makes it." Run `car.hasSunroof = true;` and print.',
      'Rub the sunroof line out. Say: "That is `delete car.hasSunroof;`." Print again to show it has gone.',
      'Ask: "But the car is `const` — how can we change it?" Draw a garage with a glued-on sign `car`. Say: "The sign always points at this garage. You can repaint the car inside, but you cannot point the sign at a different garage." Show `car = { … }` and the error.',
      'Show `"fuel" in car` and `"wings" in car`. Ask them to predict each.',
      'Show the typo mistake (`car.colur`) and ask: "Why was there no error?" Then practice and quiz.'
    ],
    questionsToAsk: [
      'What happens if you assign to a key that does not exist? (JavaScript creates it.)',
      'Why can we change `car.fuel` when `car` is `const`? (`const` fixes which object the variable points to, not what is inside it.)',
      'What does `"wheels" in car` give if there is no wheels key? (`false`)',
      'How is `delete car.fuel` different from `car.fuel = undefined`? (Delete removes the key; undefined leaves the key with no value.)'
    ],
    watchFor: [
      'Believing `const` objects are completely frozen.',
      'Writing `let car.fuel = 50;` (adding `let` in front of a property).',
      'Typos in key names silently creating new properties.',
      'Forgetting quotes on the left of `in`.'
    ],
    explorerTips: 'Use a paper logbook and a pencil with an eraser: update = rub out and rewrite, add = write a new line, delete = rub out the whole line. Run one change at a time and print after every change so they can see the object evolve.',
    challengerTips: 'Explore `delete` versus setting `undefined` with `in`. Ask them to write a function that only updates a property if it already exists (using `in`), and one that adds a property using a key from a variable (`car[part] = value`). Set the `upgrade` challenge.'
  },
  explorer: {
    analogy: 'Think of a **whiteboard fridge chart** for your bike:\n\n- **Update**: rub out "Tyres: flat" and write "Tyres: pumped".\n- **Add**: write a new line, "Bell: yes".\n- **Delete**: wipe the "Bell" line off completely.\n- **Check** (`in`): look at the chart — is there a "Bell" line at all?\n\nThe chart is stuck to the fridge with a strong magnet (`const`). You cannot swap it for a different chart, but you can change what is written on it as much as you like.'
  },
  challenger: {
    deeper: 'Two subtle ideas. First, `in` and `=== undefined` are **not** quite the same test: a property can exist but hold `undefined`, so `"key" in obj` is the more honest check for *"does this key exist?"*. Second, because brackets can use a variable, you can change properties whose names you only know while the program runs — `car[part] = value` adds or updates whichever key `part` holds. This is how settings menus and save files work.',
    code: `const car = { model: "Zoomster", fuel: 20 };
car.fuel = undefined;
console.log(car.fuel === undefined);
console.log("fuel" in car);

const part = "spoiler";
car[part] = "red";
delete car.fuel;
console.log(car);`,
    output: `true
true
{ model: "Zoomster", spoiler: "red" }`
  },
  practice: [
    {
      id: 'p1', type: 'predict',
      q: 'What will this print?',
      code: `const bike = { gears: 6, colour: "red" };
bike.gears = 21;
console.log(bike.gears);`,
      answer: '21',
      hints: ['The second line replaces the old value.'],
      solution: 'It prints **21**. `bike.gears = 21;` **updates** the property, throwing away the old value 6.'
    },
    {
      id: 'p2', type: 'mcq',
      q: 'Which line adds a new property called `bell` with the value `true` to the `bike` object?',
      options: ['bike + bell = true;', 'add bike.bell = true;', 'let bike.bell = true;', 'bike.bell = true;'],
      answer: 3,
      hints: ['Adding a property looks just like updating one.', 'You never put `let` in front of a property.'],
      solution: '`bike.bell = true;` — assigning to a key that does not exist yet **creates** it. There is no special "add" keyword, and `let` is only for variables.'
    },
    {
      id: 'p3', type: 'fill',
      q: 'Fill in the blank to remove the `sticker` property, so only `wheels` is left.',
      code: `const scooter = { wheels: 2, sticker: "flames" };
___ scooter.sticker;
console.log(scooter);`,
      blanks: [['delete']],
      output: '{ wheels: 2 }',
      hints: ['Which keyword removes a property?'],
      solution: '`delete scooter.sticker;` removes the key and its value, leaving `{ wheels: 2 }`.'
    },
    {
      id: 'p4', type: 'tf',
      q: 'True or false: you can change a property of an object that is stored in a `const` variable.',
      answer: true,
      hints: ['Think of the garage sign that is glued on. Can you still repaint the car inside?'],
      solution: '**True.** `const` only stops the variable being pointed at a *different* object. The properties inside the object can still be updated, added and deleted.'
    },
    {
      id: 'p5', type: 'predict',
      q: 'What will this print?',
      code: `const van = { seats: 7, doors: 5 };
console.log("seats" in van);
console.log("wheels" in van);`,
      answer: 'true\nfalse',
      hints: ['`in` checks whether the object has that key.'],
      solution: '`van` has a `seats` key, so the first line prints **true**. There is no `wheels` key, so the second prints **false**.'
    },
    {
      id: 'p6', type: 'error',
      q: 'This code crashes with *TypeError: Assignment to constant variable.* How should it be fixed?',
      code: `const truck = { load: 0 };
truck = { load: 500 };
console.log(truck.load);`,
      options: [
        'Change `const` to `let` and add `let` before `truck.load`.',
        'Update the property instead: `truck.load = 500;`',
        'Delete the truck first with `delete truck;`',
        'Put the number 500 in quotes.'
      ],
      answer: 1,
      solutionCode: `const truck = { load: 0 };
truck.load = 500;
console.log(truck.load);`,
      output: '500',
      hints: ['Do you really need a whole new object, or just a new value for one property?'],
      solution: 'Line 2 tries to point the `const` variable at a brand-new object, which is not allowed. We only need to change one fact, so update the property: `truck.load = 500;`. It prints **500**.'
    },
    {
      id: 'p7', type: 'code',
      q: 'Starting from the `train` object: add **2** to `carriages` using `+=`, set `isLate` to `true`, and add a new property `destination` with the value `"Seaview"`. Then print the whole object.',
      starter: 'const train = { carriages: 4, passengers: 120, isLate: false };\n\n// Make your three changes here\n\nconsole.log(train);\n',
      solutionCode: `const train = { carriages: 4, passengers: 120, isLate: false };

train.carriages += 2;
train.isLate = true;
train.destination = "Seaview";

console.log(train);`,
      check: { output: '{ carriages: 6, passengers: 120, isLate: true, destination: "Seaview" }' },
      hints: ['`train.carriages += 2;` adds 2 to the old value.', 'Adding `destination` looks exactly like updating — just use a new key.'],
      solution: 'Two updates and one addition. `+=` turns 4 into 6, `isLate` becomes `true`, and assigning to the new key `destination` creates it at the end of the object.'
    },
    {
      id: 'p8', type: 'predict', track: 'explorer',
      q: 'What does this print?',
      code: `const boat = { name: "Sea Pickle", sails: 1 };
boat.sails = 3;
console.log(boat);`,
      options: [
        '{ name: "Sea Pickle", sails: 1 }',
        '{ name: "Sea Pickle", sails: 3 }',
        '{ name: "Sea Pickle", sails: 1, sails: 3 }',
        'An error, because boat is const'
      ],
      answer: 1,
      hints: ['Does updating a property add a second copy, or replace the value?'],
      solution: 'The value of `sails` is **replaced**, so it prints `{ name: "Sea Pickle", sails: 3 }`. Changing a property of a `const` object is allowed.'
    },
    {
      id: 'p9', type: 'code', track: 'explorer',
      q: 'The go-kart\'s `speed` is 10. Use `+=` to make it 5 faster, then print `kart.speed`.',
      starter: 'const kart = { speed: 10 };\n\n// Make it 5 faster\n\n// Print the speed\n',
      solutionCode: `const kart = { speed: 10 };
kart.speed += 5;
console.log(kart.speed);`,
      check: { output: '15' },
      hints: ['Write the property, then `+=`, then the amount to add.'],
      solution: '`kart.speed += 5;` adds 5 to the old value, so `kart.speed` becomes **15**.'
    },
    {
      id: 'p10', type: 'predict', track: 'challenger',
      q: 'Look very closely at the spelling. What is printed?',
      code: `const plane = { altitude: 1000 };
plane.altitude += 500;
plane.altitde = 9000;
console.log(plane.altitude);
console.log(plane);`,
      answer: '1500\n{ altitude: 1500, altitde: 9000 }',
      hints: ['Is `altitde` the same key as `altitude`?', 'Assigning to a key that does not exist does something without any error.'],
      solution: 'Line 2 updates `altitude` to **1500**. Line 3 has a typo, `altitde`, which **creates a new property** instead of updating. So `plane.altitude` is still 1500, and the object now has two properties: `{ altitude: 1500, altitde: 9000 }`.'
    },
    {
      id: 'p11', type: 'code', track: 'challenger',
      q: 'Write a function `refuel(vehicle, amount)`:\n- If the vehicle has **no** `fuel` key, return `"No fuel tank!"`.\n- Otherwise add `amount` to `vehicle.fuel`, but never let it go above **60** (the tank is full at 60). Return the new fuel level.',
      starter: 'function refuel(vehicle, amount) {\n  // Your code here\n}\n',
      solutionCode: `function refuel(vehicle, amount) {
  if (!("fuel" in vehicle)) {
    return "No fuel tank!";
  }
  vehicle.fuel += amount;
  if (vehicle.fuel > 60) {
    vehicle.fuel = 60;
  }
  return vehicle.fuel;
}`,
      check: {
        output: '55\n60\nNo fuel tank!\n{ fuel: 60 }',
        tests: 'const testCar = { fuel: 50 };\nconsole.log(refuel(testCar, 5));\nconsole.log(refuel(testCar, 20));\nconsole.log(refuel({ pedals: 2 }, 10));\nconsole.log(testCar);'
      },
      hints: ['Use `"fuel" in vehicle` to check for the key. `!` flips true and false.', 'Add first, then if the fuel is over 60, set it back to 60.'],
      solution: '`!("fuel" in vehicle)` is true when there is no fuel key, so a bike-like object gets the message. Otherwise `+=` adds the fuel and a second `if` caps it at 60. Because objects are changed in place, `testCar` itself ends up with `fuel: 60`. The brackets around `"fuel" in vehicle` matter: they make the `in` check happen before `!` flips it.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code',
    q: '**The upgrade garage.** Write a function `upgrade(car, part, value)` that sets the property named by `part` to `value`. It should **return**:\n- `"Updated <part>"` if the car already had that property, or\n- `"Added <part>"` if it is a brand-new property.',
    starter: 'function upgrade(car, part, value) {\n  // Your code here\n}\n',
    solutionCode: `function upgrade(car, part, value) {
  let message = "Added " + part;
  if (part in car) {
    message = "Updated " + part;
  }
  car[part] = value;
  return message;
}`,
    check: {
      output: 'Updated colour\nAdded spoiler\nUpdated spoiler\n{ model: "Zoomster", colour: "orange", spoiler: false }',
      tests: 'const testCar = { model: "Zoomster", colour: "blue" };\nconsole.log(upgrade(testCar, "colour", "orange"));\nconsole.log(upgrade(testCar, "spoiler", true));\nconsole.log(upgrade(testCar, "spoiler", false));\nconsole.log(testCar);'
    },
    hints: [
      'The key name is in the variable `part`, so you need bracket notation: `car[part] = value;`.',
      'Check `part in car` **before** you set the value — afterwards it will always be true!',
      'Store the right message in a variable first, then make the change, then return the message.'
    ],
    solution: 'The order is the clever bit. We check `part in car` **first**, while we can still tell whether the key existed. Then `car[part] = value;` updates or adds the property (brackets, because the key is in a variable). Finally we return the message we chose. No quotes around `part` in `part in car`, because `part` is a variable that already holds the key as a string.'
  },
  quiz: [
    {
      q: 'Which line changes the car\'s `fuel` to 30?',
      options: ['car.fuel === 30;', 'car.fuel = 30;', 'car = fuel 30;', 'fuel.car = 30;'],
      answer: 1,
      hint: 'One equals sign means "put into".',
      explain: '`car.fuel = 30;` assigns 30 to the `fuel` property. `===` only compares; it does not change anything.'
    },
    {
      q: 'What does `delete pet.age;` do?',
      options: ['Sets age to 0', 'Deletes the whole pet object', 'Removes the age property from pet', 'Causes an error'],
      answer: 2,
      hint: 'It affects one property only.',
      explain: '`delete` removes the `age` key and its value. The rest of `pet` stays.'
    },
    {
      q: 'What happens here?',
      code: 'const car = { seats: 4 };\ncar.seats = 5;',
      options: ['seats becomes 5', 'An error, because car is const', 'A second seats property is added', 'Nothing changes'],
      answer: 0,
      hint: 'Is the variable being pointed at a new object, or is a property being changed?',
      explain: 'Changing a property of a `const` object is allowed, so `seats` becomes 5.'
    },
    {
      q: 'What does `"wings" in { legs: 4 }` give?',
      options: ['true', 'undefined', '"wings"', 'false'],
      answer: 3,
      hint: 'Does the object have a key called wings?',
      explain: 'The object has no `wings` key, so `in` gives `false`.'
    },
    {
      q: 'What happens if you assign a value to a property that does not exist yet?',
      options: ['You get an error', 'JavaScript creates the new property', 'Nothing happens', 'The whole object is emptied'],
      answer: 1,
      hint: 'Think of `car.hasSunroof = true;`.',
      explain: 'Assigning to a new key **adds** that property to the object.'
    }
  ],
  flashcards: [
    { front: 'How do you add a property?', back: 'Assign to a new key: `car.hasSunroof = true;` — JavaScript creates it.' },
    { front: 'How do you remove a property?', back: '`delete car.hasSunroof;`' },
    { front: 'Can a `const` object change?', back: 'Its properties can. But the variable cannot be pointed at a different object.' },
    { front: 'How do you check if an object has a key?', back: '`"key" in obj` — gives `true` or `false`.' }
  ],
  summary: [
    '**Update** a property with `obj.key = newValue;` — shortcuts like `+=` and `++` work too.',
    '**Add** a property by assigning to a new key; a typo silently adds a wrong one.',
    '**Delete** a property with `delete obj.key;`.',
    'A `const` object\'s properties can change, but you cannot replace the whole object.',
    '`"key" in obj` checks whether a key exists.'
  ]
});
