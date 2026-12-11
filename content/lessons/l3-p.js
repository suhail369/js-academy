JSA.project({
  id: 'l3-p',
  title: 'Theme Park Ride Checker',
  emoji: '🎢',
  difficulty: 'Intermediate',
  story: 'Welcome to **Thunder Bay Theme Park**! The brand-new *Sky Serpent* rollercoaster opens this weekend, but the computer at the ride gate has not been programmed yet. Your mission: write the program that checks every rider, works out their ticket price, and decides who gets to skip the queue with a fast-pass.',
  objective: 'Build a console program that checks riders against height and age rules, works out ticket prices from age bands, prints the right queue message for each type of pass, and finishes with a friendly goodbye. You will test five different riders by re-assigning the same variables. Along the way you will practise if / else, else-if chains, logical operators, nested conditions, switch, truthy/falsy values and the ternary operator: everything from Level 3!',
  concepts: ['comparison operators', 'if / else', 'else-if chains', 'logical operators (&&, ||, !)', 'nested conditions', 'switch', 'truthy and falsy values', 'ternary operator'],
  requirements: [
    'Print a header `=== Rider: <name> ===` for every rider, using `Guest` when the name is an empty string.',
    'Refuse riders younger than 8, or shorter than 120 cm, or taller than 195 cm, with a clear message.',
    'Riders from 120 cm up to 139 cm may only ride if they come with an adult.',
    'Work out the ticket price from age bands: 8–11 → 15 coins, 12–17 → 20 coins, 18–64 → 30 coins, 65 and over → 18 coins.',
    'Use a `switch` on `passType` to print the queue message for `"gold"`, `"silver"` or anything else.',
    'Use a ternary to print a birthday message or a normal goodbye.',
    'Riders who cannot ride get no ticket, and are pointed to a gentler ride instead.',
    'Test at least five riders by re-assigning the variables (without writing `let` again).'
  ],
  steps: [
    {
      title: '1. Set up the rules and the boxes',
      text: 'The ride rules never change, so store them with `const`. Then create **one** set of `let` variables for the rider details and the results. You will re-fill these boxes for every rider, so they are declared only once, at the top.',
      code: `const minAge = 8;
const minHeight = 120;   // cm
const soloHeight = 140;  // cm: shorter riders need an adult
const maxHeight = 195;   // cm: the safety bar limit

let riderName = "";
let age = 0;
let height = 0;
let withAdult = false;
let passType = "";
let isBirthday = false;

let displayName = "";
let canRide = false;
let price = 0;`
    },
    {
      title: '2. Fill in the first rider and print a header',
      text: 'Assign the first rider\'s details (no `let`!). Some riders do not give their name, so use truthy/falsy with a ternary: if `riderName` is not empty use it, otherwise use `"Guest"`.',
      code: `riderName = "Zara";
age = 13;
height = 152;
withAdult = false;
passType = "gold";
isBirthday = false;

displayName = riderName ? riderName : "Guest";
console.log("=== Rider: " + displayName + " ===");`
    },
    {
      title: '3. Can they ride?',
      text: 'Start by assuming **no**: `canRide = false;`. Then use an else-if chain to check each problem in turn: too young; outside the height range (use `||`); too short to ride alone **and** no adult (use `&&` and `!`). If none of the problems apply, the final `else` lets them ride.',
      code: `canRide = false;
if (age < minAge) {
  console.log("Sorry, you must be at least " + minAge + " years old.");
} else if (height < minHeight || height > maxHeight) {
  console.log("Sorry, riders must be " + minHeight + " to " + maxHeight + " cm tall.");
} else if (height < soloHeight && !withAdult) {
  console.log("Under " + soloHeight + " cm? Please ride with an adult.");
} else {
  canRide = true;
  console.log("Welcome aboard the Sky Serpent!");
}`
    },
    {
      title: '4. Work out the ticket price (nested inside canRide)',
      text: 'Only riders who passed the checks need a ticket, so everything from now on goes **inside** `if (canRide) { … }`. Add a reminder for riders under 140 cm, then an else-if chain for the age bands. Remember: order matters!',
      code: `if (canRide) {
  if (height < soloHeight) {
    console.log("Remember: sit next to your adult.");
  }

  if (age < 12) {
    price = 15;
  } else if (age < 18) {
    price = 20;
  } else if (age < 65) {
    price = 30;
  } else {
    price = 18;
  }
  console.log("Ticket: " + price + " coins");

  // step 5 and step 6 go here, still inside the braces
} else {
  console.log("No ticket sold. Why not try the Teacup Twirl?");
}`
    },
    {
      title: '5. The fast-pass switch',
      text: 'Still inside the `if (canRide)` block, use a switch on `passType`. Gold skips the whole queue, silver gets a short queue, and anything else (the `default`) waits in the standard queue. Do not forget the `break`s!',
      code: `  switch (passType) {
    case "gold":
      console.log("Fast-pass: skip the whole queue!");
      break;
    case "silver":
      console.log("Fast-pass: short queue (about 10 minutes)");
      break;
    default:
      console.log("Queue: standard (about 45 minutes)");
  }`
    },
    {
      title: '6. A friendly goodbye with a ternary',
      text: 'One line, two possible messages: a ternary is perfect. It still goes inside the `if (canRide)` block.',
      code: `  console.log(isBirthday ? "Happy birthday! Your ride photo is free." : "Enjoy the ride!");`
    },
    {
      title: '7. Test more riders',
      text: 'Print a blank line with `console.log("");`, then re-assign the rider variables for the next person (**no** `let`) and copy the whole decision block from steps 2–6 underneath. Test five riders: Zara (13, 152 cm, gold), Leo (9, 131 cm, with an adult, no pass, birthday), Noah (10, 128 cm, no adult, silver), a rider with no name (7, 124 cm) and Amir (67, 178 cm, silver). Yes, copying the block is repetitive. In Levels 4 and 5 you will learn loops and functions, which solve exactly this problem!'
    }
  ],
  starter: {
    html: '',
    css: '',
    js: `// ============================================
//  Sky Serpent Ride Checker - Thunder Bay Park
// ============================================

// Ride rules (these never change, so they are const)
const minAge = 8;
const minHeight = 120;   // cm
const soloHeight = 140;  // cm: shorter riders need an adult
const maxHeight = 195;   // cm: the safety bar limit

// Rider details (we re-fill these boxes for every rider)
let riderName = "";
let age = 0;
let height = 0;
let withAdult = false;
let passType = "";
let isBirthday = false;

// Results the program works out
let displayName = "";
let canRide = false;
let price = 0;

// ---------- Rider 1 ----------
riderName = "Zara";
age = 13;
height = 152;
withAdult = false;
passType = "gold";
isBirthday = false;

// TODO 1: use a ternary to set displayName ("Guest" if riderName is empty)
//         then print "=== Rider: " + displayName + " ==="

// TODO 2: set canRide to false, then use an else-if chain to check:
//         too young? outside the height range? under 140 cm without an adult?
//         otherwise canRide = true and print a welcome message

// TODO 3: if canRide is true:
//         - remind riders under 140 cm to sit next to their adult
//         - work out the price with an else-if chain (8-11: 15, 12-17: 20, 18-64: 30, 65+: 18)
//         - use a switch on passType for the queue message
//         - use a ternary for the birthday / goodbye message
//         otherwise print "No ticket sold. Why not try the Teacup Twirl?"

// TODO 4: print a blank line, re-assign the variables for Rider 2 (no let!)
//         and copy your decision code underneath. Repeat for riders 3, 4 and 5.
`
  },
  hints: [
    'Declare every variable **once** with `let` at the top. For each new rider, just re-assign: `age = 9;`, never `let age = 9;` a second time.',
    'Reset `canRide = false;` at the start of every rider, otherwise a "yes" from the previous rider can leak into the next one.',
    'For the height range, being **outside** the range uses `||`: `height < minHeight || height > maxHeight`.',
    '"Under 140 cm and no adult" is `height < soloHeight && !withAdult`.',
    'Check the price bands in order (`age < 12`, then `age < 18`, then `age < 65`), and let the final `else` catch everyone 65 and over.',
    'Every `case` in the switch needs its own `break;`, or a gold rider will also be told about the silver queue.'
  ],
  solution: {
    html: '',
    css: '',
    js: `// ============================================
//  Sky Serpent Ride Checker - Thunder Bay Park
// ============================================

// Ride rules (these never change, so they are const)
const minAge = 8;
const minHeight = 120;   // cm
const soloHeight = 140;  // cm: shorter riders need an adult
const maxHeight = 195;   // cm: the safety bar limit

// Rider details (we re-fill these boxes for every rider)
let riderName = "";
let age = 0;
let height = 0;
let withAdult = false;
let passType = "";
let isBirthday = false;

// Results the program works out
let displayName = "";
let canRide = false;
let price = 0;

// ---------- Rider 1 ----------
riderName = "Zara";
age = 13;
height = 152;
withAdult = false;
passType = "gold";
isBirthday = false;

displayName = riderName ? riderName : "Guest";
console.log("=== Rider: " + displayName + " ===");

canRide = false;
if (age < minAge) {
  console.log("Sorry, you must be at least " + minAge + " years old.");
} else if (height < minHeight || height > maxHeight) {
  console.log("Sorry, riders must be " + minHeight + " to " + maxHeight + " cm tall.");
} else if (height < soloHeight && !withAdult) {
  console.log("Under " + soloHeight + " cm? Please ride with an adult.");
} else {
  canRide = true;
  console.log("Welcome aboard the Sky Serpent!");
}

if (canRide) {
  if (height < soloHeight) {
    console.log("Remember: sit next to your adult.");
  }

  if (age < 12) {
    price = 15;
  } else if (age < 18) {
    price = 20;
  } else if (age < 65) {
    price = 30;
  } else {
    price = 18;
  }
  console.log("Ticket: " + price + " coins");

  switch (passType) {
    case "gold":
      console.log("Fast-pass: skip the whole queue!");
      break;
    case "silver":
      console.log("Fast-pass: short queue (about 10 minutes)");
      break;
    default:
      console.log("Queue: standard (about 45 minutes)");
  }

  console.log(isBirthday ? "Happy birthday! Your ride photo is free." : "Enjoy the ride!");
} else {
  console.log("No ticket sold. Why not try the Teacup Twirl?");
}

console.log("");

// ---------- Rider 2 ----------
riderName = "Leo";
age = 9;
height = 131;
withAdult = true;
passType = "none";
isBirthday = true;

displayName = riderName ? riderName : "Guest";
console.log("=== Rider: " + displayName + " ===");

canRide = false;
if (age < minAge) {
  console.log("Sorry, you must be at least " + minAge + " years old.");
} else if (height < minHeight || height > maxHeight) {
  console.log("Sorry, riders must be " + minHeight + " to " + maxHeight + " cm tall.");
} else if (height < soloHeight && !withAdult) {
  console.log("Under " + soloHeight + " cm? Please ride with an adult.");
} else {
  canRide = true;
  console.log("Welcome aboard the Sky Serpent!");
}

if (canRide) {
  if (height < soloHeight) {
    console.log("Remember: sit next to your adult.");
  }

  if (age < 12) {
    price = 15;
  } else if (age < 18) {
    price = 20;
  } else if (age < 65) {
    price = 30;
  } else {
    price = 18;
  }
  console.log("Ticket: " + price + " coins");

  switch (passType) {
    case "gold":
      console.log("Fast-pass: skip the whole queue!");
      break;
    case "silver":
      console.log("Fast-pass: short queue (about 10 minutes)");
      break;
    default:
      console.log("Queue: standard (about 45 minutes)");
  }

  console.log(isBirthday ? "Happy birthday! Your ride photo is free." : "Enjoy the ride!");
} else {
  console.log("No ticket sold. Why not try the Teacup Twirl?");
}

console.log("");

// ---------- Rider 3 ----------
riderName = "Noah";
age = 10;
height = 128;
withAdult = false;
passType = "silver";
isBirthday = false;

displayName = riderName ? riderName : "Guest";
console.log("=== Rider: " + displayName + " ===");

canRide = false;
if (age < minAge) {
  console.log("Sorry, you must be at least " + minAge + " years old.");
} else if (height < minHeight || height > maxHeight) {
  console.log("Sorry, riders must be " + minHeight + " to " + maxHeight + " cm tall.");
} else if (height < soloHeight && !withAdult) {
  console.log("Under " + soloHeight + " cm? Please ride with an adult.");
} else {
  canRide = true;
  console.log("Welcome aboard the Sky Serpent!");
}

if (canRide) {
  if (height < soloHeight) {
    console.log("Remember: sit next to your adult.");
  }

  if (age < 12) {
    price = 15;
  } else if (age < 18) {
    price = 20;
  } else if (age < 65) {
    price = 30;
  } else {
    price = 18;
  }
  console.log("Ticket: " + price + " coins");

  switch (passType) {
    case "gold":
      console.log("Fast-pass: skip the whole queue!");
      break;
    case "silver":
      console.log("Fast-pass: short queue (about 10 minutes)");
      break;
    default:
      console.log("Queue: standard (about 45 minutes)");
  }

  console.log(isBirthday ? "Happy birthday! Your ride photo is free." : "Enjoy the ride!");
} else {
  console.log("No ticket sold. Why not try the Teacup Twirl?");
}

console.log("");

// ---------- Rider 4 (did not give a name) ----------
riderName = "";
age = 7;
height = 124;
withAdult = true;
passType = "gold";
isBirthday = true;

displayName = riderName ? riderName : "Guest";
console.log("=== Rider: " + displayName + " ===");

canRide = false;
if (age < minAge) {
  console.log("Sorry, you must be at least " + minAge + " years old.");
} else if (height < minHeight || height > maxHeight) {
  console.log("Sorry, riders must be " + minHeight + " to " + maxHeight + " cm tall.");
} else if (height < soloHeight && !withAdult) {
  console.log("Under " + soloHeight + " cm? Please ride with an adult.");
} else {
  canRide = true;
  console.log("Welcome aboard the Sky Serpent!");
}

if (canRide) {
  if (height < soloHeight) {
    console.log("Remember: sit next to your adult.");
  }

  if (age < 12) {
    price = 15;
  } else if (age < 18) {
    price = 20;
  } else if (age < 65) {
    price = 30;
  } else {
    price = 18;
  }
  console.log("Ticket: " + price + " coins");

  switch (passType) {
    case "gold":
      console.log("Fast-pass: skip the whole queue!");
      break;
    case "silver":
      console.log("Fast-pass: short queue (about 10 minutes)");
      break;
    default:
      console.log("Queue: standard (about 45 minutes)");
  }

  console.log(isBirthday ? "Happy birthday! Your ride photo is free." : "Enjoy the ride!");
} else {
  console.log("No ticket sold. Why not try the Teacup Twirl?");
}

console.log("");

// ---------- Rider 5 ----------
riderName = "Amir";
age = 67;
height = 178;
withAdult = false;
passType = "silver";
isBirthday = false;

displayName = riderName ? riderName : "Guest";
console.log("=== Rider: " + displayName + " ===");

canRide = false;
if (age < minAge) {
  console.log("Sorry, you must be at least " + minAge + " years old.");
} else if (height < minHeight || height > maxHeight) {
  console.log("Sorry, riders must be " + minHeight + " to " + maxHeight + " cm tall.");
} else if (height < soloHeight && !withAdult) {
  console.log("Under " + soloHeight + " cm? Please ride with an adult.");
} else {
  canRide = true;
  console.log("Welcome aboard the Sky Serpent!");
}

if (canRide) {
  if (height < soloHeight) {
    console.log("Remember: sit next to your adult.");
  }

  if (age < 12) {
    price = 15;
  } else if (age < 18) {
    price = 20;
  } else if (age < 65) {
    price = 30;
  } else {
    price = 18;
  }
  console.log("Ticket: " + price + " coins");

  switch (passType) {
    case "gold":
      console.log("Fast-pass: skip the whole queue!");
      break;
    case "silver":
      console.log("Fast-pass: short queue (about 10 minutes)");
      break;
    default:
      console.log("Queue: standard (about 45 minutes)");
  }

  console.log(isBirthday ? "Happy birthday! Your ride photo is free." : "Enjoy the ride!");
} else {
  console.log("No ticket sold. Why not try the Teacup Twirl?");
}`,
    output: `=== Rider: Zara ===
Welcome aboard the Sky Serpent!
Ticket: 20 coins
Fast-pass: skip the whole queue!
Enjoy the ride!

=== Rider: Leo ===
Welcome aboard the Sky Serpent!
Remember: sit next to your adult.
Ticket: 15 coins
Queue: standard (about 45 minutes)
Happy birthday! Your ride photo is free.

=== Rider: Noah ===
Under 140 cm? Please ride with an adult.
No ticket sold. Why not try the Teacup Twirl?

=== Rider: Guest ===
Sorry, you must be at least 8 years old.
No ticket sold. Why not try the Teacup Twirl?

=== Rider: Amir ===
Welcome aboard the Sky Serpent!
Ticket: 18 coins
Fast-pass: short queue (about 10 minutes)
Enjoy the ride!`
  },
  explanation: [
    {
      title: 'Declare once, re-assign for every rider',
      text: 'We cannot write `let age` twice. JavaScript would complain that it "has already been declared". So all the boxes are created **once** at the top, and each rider section simply re-fills them. The ride rules use `const` because they never change.',
      code: `let age = 0;      // at the top, once

age = 13;         // Rider 1
age = 9;          // Rider 2 (no let!)`
    },
    {
      title: 'Checking problems first with an else-if chain',
      text: 'The "can they ride?" chain checks each **problem** in turn: too young, outside the height range, too short to ride alone without an adult. The chain stops at the first problem it finds, so every refused rider gets exactly one clear reason. Only a rider with no problems reaches the final `else`, which sets `canRide = true`. Notice the logical operators: `||` for "outside the range" and `&&` with `!` for "short **and** not with an adult".',
      code: `} else if (height < minHeight || height > maxHeight) {
  ...
} else if (height < soloHeight && !withAdult) {`
    },
    {
      title: 'Nesting: tickets only for riders who can ride',
      text: 'The price, the queue message and the goodbye are all **nested** inside `if (canRide) { … }`. A refused rider never reaches them, which is exactly what we want: there is no point working out a price for someone who cannot ride. The outer `else` points them to the Teacup Twirl instead.'
    },
    {
      title: 'Price bands: order matters',
      text: 'The price chain uses `<` checks, so it goes from the **youngest** band upwards: under 12, under 18, under 65, and the final `else` catches 65 and over. Each `else if` already knows the checks above it were false, so `age < 18` really means "12 to 17".',
      code: `if (age < 12) {
  price = 15;
} else if (age < 18) {
  price = 20;
} else if (age < 65) {
  price = 30;
} else {
  price = 18;
}`
    },
    {
      title: 'switch, truthy/falsy and the ternary',
      text: 'The pass type is one value compared against exact matches, which is a perfect job for `switch`, with `default` for "none" or anything unexpected. Rider 4 gave no name: `""` is falsy, so `riderName ? riderName : "Guest"` gives `"Guest"`. The goodbye is a choice between two messages, so a ternary keeps it to one line.'
    }
  ],
  mistakes: [
    {
      title: 'Writing let again for the next rider',
      wrong: `let age = 13;
// ...Rider 1 code...
let age = 9;`,
      right: `let age = 13;
// ...Rider 1 code...
age = 9;`,
      why: '`let` creates a **new** box, and a box with that name already exists, so JavaScript stops with *"Identifier \'age\' has already been declared"*. Declare once, then re-assign.'
    },
    {
      title: 'Forgetting to reset canRide',
      wrong: `// Rider 3 (Noah, no adult)
riderName = "Noah";
// ... (no canRide = false; here)
if (age < minAge) {`,
      right: `// Rider 3 (Noah, no adult)
riderName = "Noah";
// ...
canRide = false;
if (age < minAge) {`,
      why: 'Leo (Rider 2) set `canRide` to `true`. If Noah\'s section does not reset it, his "please ride with an adult" message prints, but `canRide` is **still true** from Leo, so Noah is sold a ticket anyway! Always reset result variables at the start of each rider.'
    },
    {
      title: 'Price bands in the wrong order',
      wrong: `if (age < 65) {
  price = 30;
} else if (age < 12) {
  price = 15;
}`,
      right: `if (age < 12) {
  price = 15;
} else if (age < 65) {
  price = 30;
}`,
      why: 'A 9-year-old is "under 65" too, so the first check catches them and they pay the adult price. With `<` checks, go from the smallest number upwards.'
    },
    {
      title: 'A missing break in the switch',
      wrong: `case "gold":
  console.log("Fast-pass: skip the whole queue!");
case "silver":
  console.log("Fast-pass: short queue (about 10 minutes)");
  break;`,
      right: `case "gold":
  console.log("Fast-pass: skip the whole queue!");
  break;
case "silver":
  console.log("Fast-pass: short queue (about 10 minutes)");
  break;`,
      why: 'Without `break`, a gold rider falls through into the silver code and gets two different queue messages.'
    }
  ],
  teacher: {
    overview: 'This project pulls the whole of Level 3 together: comparisons, an else-if chain of problem checks, `&&` / `||` / `!`, nesting, a switch, truthy/falsy and a ternary. Two important lessons hide inside: **declare once, re-assign many times**, and **reset result variables for each new case**. The repetition of the rider block is deliberate. Point out that it feels clumsy, because that is the motivation for loops (Level 4) and functions (Level 5).',
    script: [
      'Read the story aloud. Then role-play the ride gate on paper: one student is the gate attendant with a printed rule card, the other hands over "rider cards" (name, age, height, adult yes/no, pass, birthday). Do all five test riders by hand first.',
      'Ask the students to write the rules in plain English before coding: "Too young if… Too short or too tall if… Needs an adult if…". Compare their wording with the requirements.',
      'Build step 1 and step 2 together and run them. Celebrate the first header line appearing.',
      'Let them build step 3 (can they ride?) themselves, using the hints. Test it with Zara, then change her values to test every branch: age 7, height 110, height 200, height 130 without an adult.',
      'Build steps 4–6 inside `if (canRide)`. Ask: "Why is the price code inside the braces?" (Refused riders do not need a ticket.)',
      'Copy the block for riders 2–5. Then deliberately delete `canRide = false;` from Rider 3 and run it. Ask them to explain why Noah suddenly gets a ticket.',
      'Compare their output with the expected output line by line. Finish with the quiz and ask: "What felt repetitive? How might a computer avoid that?"'
    ],
    questionsToAsk: [
      'Why are the ride rules `const` but the rider details `let`? (The rules never change; the rider details change for every rider.)',
      'Why does each rider section start with `canRide = false;`? (So the previous rider\'s answer cannot leak into this one.)',
      'Which logical operator checks "outside the height range", and why? (`||`, because being too short **or** too tall is a problem.)',
      'Why is the price chain nested inside `if (canRide)`? (Only riders who passed the checks need a ticket.)',
      'Why does Rider 4 show as "Guest"? (`""` is falsy, so the ternary picks "Guest".)'
    ],
    watchFor: [
      'Writing `let` again for each rider.',
      'Forgetting to reset `canRide` (and leftover prices from the previous rider).',
      'Putting the price/switch/goodbye code outside the `if (canRide)` block.',
      'Using `&&` for the height range ("too short AND too tall" can never both be true).',
      'Missing `break` statements in the switch.'
    ],
    explorerTips: 'Work with one rider only until the whole decision block works. Use the paper role-play for every new branch before coding it. Have a printed rules card next to the keyboard. It is fine to stop at three riders, as long as each one tests a different branch.',
    challengerTips: 'Once the five riders work, ask them to add a running total of coins taken and a count of refused riders (no loops needed: `totalCoins = totalCoins + price;` inside each rider\'s `if (canRide)`). Then try the extensions, especially the family discount and the "vip" pass sharing the gold case (stacked cases).'
  },
  explorer: {
    note: 'Build the program for **one rider** first: the header, the "can they ride?" chain and the price. Run it after every step. When that works, add the switch and the ternary. Then copy the block for a second and third rider, choosing values that test different branches (for example, one rider who can ride and one who is too young).'
  },
  challenger: {
    note: 'Add a **takings report**: create `let totalCoins = 0;` and `let refusedRiders = 0;` at the top. Inside each rider\'s `if (canRide)` add the price to `totalCoins`; in the `else` add 1 to `refusedRiders`. After the last rider print `Total takings: 53 coins` and `Riders refused: 2` (check those numbers by hand first!). Then add a sixth rider who is 198 cm tall to test the "too tall" branch.'
  },
  extensions: [
    'Add a sixth test rider who is 198 cm tall, and check that they get the height message.',
    'Add a family discount: riders under 12 who come with an adult pay 3 coins less. Where in the program should this go?',
    'Add a `"vip"` pass that works exactly like `"gold"`, using stacked cases (`case "gold": case "vip":`).',
    'Add `let windSpeed = 70;` at the top. If the wind is over 60, print "Sky Serpent closed: too windy!" for every rider instead of checking them. Hint: wrap each rider\'s checks in another if/else.',
    'Write a second ride, the gentle Teacup Twirl (any height, age 3 and over), and test the refused Sky Serpent riders on it.'
  ],
  quiz: [
    {
      q: 'Why does each rider section begin with `canRide = false;`?',
      options: ['To delete the variable', 'So the answer from the previous rider cannot leak into this one', 'Because `let` must be repeated for every rider', 'To make the program run faster'],
      answer: 1,
      hint: 'What would `canRide` still hold after Leo, who was allowed to ride?',
      explain: 'Resetting to `false` means each rider starts with "not allowed" and only becomes `true` if they pass every check.'
    },
    {
      q: 'Using the price chain, how much does a 17-year-old pay?',
      options: ['15 coins', '30 coins', '18 coins', '20 coins'],
      answer: 3,
      hint: 'Is 17 under 12? Is it under 18?',
      explain: '`17 < 12` is false, `17 < 18` is true, so the price is 20 coins.'
    },
    {
      q: 'What does this print?',
      code: 'let passType = "bronze";\nswitch (passType) {\n  case "gold":\n    console.log("Skip the queue");\n    break;\n  case "silver":\n    console.log("Short queue");\n    break;\n  default:\n    console.log("Standard queue");\n}',
      options: ['Skip the queue', 'Short queue', 'Standard queue', 'Nothing'],
      answer: 2,
      hint: 'Is there a case for "bronze"?',
      explain: 'No case matches "bronze", so the default runs and prints "Standard queue".'
    },
    {
      q: 'What does `riderName ? riderName : "Guest"` give when `riderName` is `""`?',
      options: ['"Guest"', '""', 'An error', 'undefined'],
      answer: 0,
      hint: 'Is an empty string truthy or falsy?',
      explain: '`""` is falsy, so the ternary chooses the value after the colon: "Guest".'
    },
    {
      q: 'A rider is 130 cm tall, aged 10, and comes with an adult. What happens?',
      options: ['Refused: too short', 'Refused: too young', 'They can ride, and are reminded to sit next to their adult', 'They get a free fast-pass'],
      answer: 2,
      hint: 'Walk through the chain: age 10 is fine, 130 is inside 120–195, and `130 < 140 && !true` is…?',
      explain: 'They pass the age and height-range checks, and because they are with an adult the third check is false, so they can ride. Being under 140 cm also triggers the "sit next to your adult" reminder.'
    }
  ],
  flashcards: [
    { front: 'How do you test several riders without loops?', back: 'Declare the variables once with `let`, then re-assign them for each rider and repeat the decision code.' },
    { front: 'How do you check that a height is outside 120–195 cm?', back: '`height < 120 || height > 195`' },
    { front: 'Why reset `canRide = false;` for every rider?', back: 'So the previous rider\'s result cannot leak into the next rider.' }
  ],
  summary: [
    'A real decision program is built from many small decisions: chains, logical operators, nesting, switch and ternaries all have their place.',
    'Check problem cases first with an else-if chain, so every refused rider gets one clear reason.',
    'Nest code that only matters in some situations (prices only for riders who can ride).',
    'Declare variables once with `let`, re-assign them for each test case, and reset results each time.',
    'Testing with several different riders proves every branch works, and the repetition shows why loops and functions are coming next.'
  ],
  consoleOnly: true
});
