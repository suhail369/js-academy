/* =====================================================================
   JS Academy — Code Playground examples
   Ready-made programs students can open, run and change.
   html = <body> content only, css = self-contained, js runs after the body.
   Console-only examples use html: '' and css: ''.
   Inside the template literals below: \` = backtick, \${ = ${ in the code.
   ===================================================================== */
(function () {
  'use strict';
  var JSA = (window.JSA = window.JSA || {});

  JSA.EXAMPLES = [
    /* ============================ LEVEL 1 ============================ */
    {
      id: 'hello-world', title: 'Hello, World!', emoji: '👋', level: 1, category: 'Basics',
      description: 'Your very first program prints messages and sums to the console — try changing the words and the numbers.',
      html: '', css: '',
      js: `// 👋 Hello, World!
// Try changing: the message inside the quotes, then press Run.
// Lines that start with // are notes for humans. The computer skips them.

console.log("Hello, World!");
console.log("I am learning JavaScript.");

// Numbers do not need quotes. The computer works out the answer for you.
console.log(2 + 3);
console.log(10 * 4);

// With quotes, it is just text, so no maths happens:
console.log("2 + 3");

// Your turn: add your own console.log line below with your name in quotes.
console.log("Coding is fun!");`
    },
    {
      id: 'about-me', title: 'About Me', emoji: '🙋', level: 1, category: 'Basics',
      description: 'A program that introduces a person, line by line, and does some maths about them — try changing every fact to be about you.',
      html: '', css: '',
      js: `// 🙋 About Me
// Try changing: put in YOUR name, age and favourite things, then press Run.
// Each console.log prints one line in the console.

console.log("Hi! My name is Zara.");
console.log("I am 12 years old.");
console.log("My favourite food is pizza.");
console.log("My favourite colour is purple.");
console.log("I have 2 cats and 1 very lazy goldfish.");

// The computer can do maths for you.
console.log("In 5 years I will be:");
console.log(12 + 5);

console.log("Roughly how many months old I am:");
console.log(12 * 12);

console.log("Total number of pets:");
console.log(2 + 1);`
    },

    /* ============================ LEVEL 2 ============================ */
    {
      id: 'maths-magic', title: 'Maths Magic', emoji: '🎩', level: 2, category: 'Basics',
      description: 'A "think of a number" trick that always ends in 5, plus remainders and powers — try changing the secret number and work out why the trick works.',
      html: '', css: '',
      js: `// 🎩 Maths Magic
// Try changing: secretNumber to ANY whole number. The magic answer is always 5!
// Can you work out why?

const secretNumber = 7;
console.log("Your secret number is " + secretNumber);

const step1 = secretNumber * 2;      // double it
const step2 = step1 + 10;            // add 10
const step3 = step2 / 2;             // halve it
const answer = step3 - secretNumber; // take away the number you started with

console.log("After doubling: " + step1);
console.log("After adding 10: " + step2);
console.log("After halving: " + step3);
console.log("✨ Magic answer: " + answer);

// More maths tricks
const sweets = 17;
const friends = 5;
console.log("Each friend gets " + Math.floor(sweets / friends) + " sweets");
console.log("Sweets left over: " + (sweets % friends));   // % gives the remainder
console.log("2 to the power of 10 is " + 2 ** 10);
console.log("4.6 rounded is " + Math.round(4.6));`
    },
    {
      id: 'string-fun', title: 'String Fun', emoji: '🔤', level: 2, category: 'Basics',
      description: 'Shout, count, slice and search a word with string tools — try changing the animal and watch every line change.',
      html: '', css: '',
      js: `// 🔤 String Fun
// Try changing: the word in favouriteAnimal, then press Run.

const favouriteAnimal = "penguin";

console.log("Animal: " + favouriteAnimal);
console.log("Shouting: " + favouriteAnimal.toUpperCase() + "!");
console.log("Number of letters: " + favouriteAnimal.length);

// Letters are counted from 0, so the first letter is at position 0
console.log("First letter: " + favouriteAnimal[0]);
console.log("Last letter: " + favouriteAnimal[favouriteAnimal.length - 1]);
console.log("First three letters: " + favouriteAnimal.slice(0, 3));
console.log("Does it contain pen? " + favouriteAnimal.includes("pen"));

// Joining strings together with + (do not forget the spaces!)
const firstName = "Kofi";
const greeting = "Hello, " + firstName + "! Do you like " + favouriteAnimal + "s?";
console.log(greeting);
console.log("That greeting has " + greeting.length + " characters.");`
    },
    {
      id: 'variables-party', title: 'Variables Party', emoji: '🎉', level: 2, category: 'Basics',
      description: 'let, const, booleans, ++, -- and typeof all at one party — try changing the guest numbers and balloons.',
      html: '', css: '',
      js: `// 🎉 Variables Party
// Try changing: the party name, the number of guests or balloons — or invite more friends!

const partyName = "Space Disco";   // const: this will never change
let guests = 3;                    // let: this will change
let balloons = 20;
let musicOn = false;               // a boolean: only true or false

console.log("Welcome to the " + partyName + " party!");
console.log("Guests so far: " + guests);

// Two more friends arrive
guests = guests + 1;   // the long way
guests += 1;           // the short way
console.log("Guests now: " + guests);

// Someone pops a balloon... oops!
balloons--;
console.log("Balloons left: " + balloons);

// Turn the music on
musicOn = true;
console.log("Is the music on? " + musicOn);

// typeof tells you what TYPE of value is inside a box
console.log(typeof partyName);
console.log(typeof guests);
console.log(typeof musicOn);

// Share the balloons out fairly
console.log("Balloons each: " + Math.floor(balloons / guests));
console.log("Balloons left over: " + (balloons % guests));`
    },

    /* ============================ LEVEL 3 ============================ */
    {
      id: 'ticket-price', title: 'Ticket Price Decider', emoji: '🎟️', level: 3, category: 'Decisions',
      description: 'An else if chain and && decide the price of a cinema ticket — try changing the age, the day and the member card.',
      html: '', css: '',
      js: `// 🎟️ Ticket Price Decider
// Try changing: age, isWeekend and hasMemberCard. Can you find the cheapest ticket?

const age = 12;
const isWeekend = true;
const hasMemberCard = false;

let price = 0;

// The checks run from top to bottom. The FIRST true one wins.
if (age < 4) {
  price = 0;    // tiny children go free
} else if (age < 13) {
  price = 5;    // child ticket
} else if (age < 65) {
  price = 9;    // adult ticket
} else {
  price = 6;    // senior ticket
}

// Weekends cost 2 coins more...
if (isWeekend) {
  price = price + 2;
}

// ...but members get 3 coins off (only if the ticket is not already free!)
if (hasMemberCard && price > 0) {
  price = price - 3;
}

console.log("Age: " + age);
console.log("Ticket price: " + price + " coins");

if (price === 0) {
  console.log("Enjoy your free visit!");
} else if (price <= 5) {
  console.log("What a bargain!");
} else {
  console.log("Enjoy the film!");
}`
    },
    {
      id: 'traffic-light', title: 'Traffic Light Switch', emoji: '🚦', level: 3, category: 'Decisions',
      description: 'A switch statement picks what to do for each traffic light colour — try every colour, then delete a break to see what happens.',
      html: '', css: '',
      js: `// 🚦 Traffic Light Switch
// Try changing: light to "red", "red and amber", "green" or "amber" — or something silly like "purple"!

const light = "amber";

// switch looks for a case that matches light EXACTLY
switch (light) {
  case "red":
    console.log("🔴 STOP! Wait behind the line.");
    break;
  case "red and amber":
    console.log("🔴🟠 Get ready...");
    break;
  case "green":
    console.log("🟢 GO! (if the way is clear)");
    break;
  case "amber":
    console.log("🟠 Stop if it is safe to do so.");
    break;
  default:
    console.log("❓ " + light + " is not a traffic light colour!");
}

// In the UK the lights go: red → red and amber → green → amber → red
let nextLight = "";
switch (light) {
  case "red":
    nextLight = "red and amber";
    break;
  case "red and amber":
    nextLight = "green";
    break;
  case "green":
    nextLight = "amber";
    break;
  case "amber":
    nextLight = "red";
    break;
  default:
    nextLight = "nobody knows!";
}
console.log("Next light: " + nextLight);

// Experiment: delete one of the break lines and run again. What changes?`
    },

    /* ============================ LEVEL 4 ============================ */
    {
      id: 'countdown', title: 'Rocket Countdown', emoji: '🚀', level: 4, category: 'Loops',
      description: 'A for loop counts down to lift-off and a while loop burns fuel — try counting down from 20 or changing how fast the fuel burns.',
      html: '', css: '',
      js: `// 🚀 Rocket Countdown
// Try changing: start from 20, count down in 2s (count -= 2), or change the fuel numbers.

console.log("Rocket ready on the launch pad...");

// for loop: start at 10, keep going while count >= 1, take 1 away each time
for (let count = 10; count >= 1; count--) {
  console.log(count + "...");
}

console.log("🚀 LIFT OFF!");

// while loop: keep burning fuel WHILE there is some left
let fuel = 100;
let seconds = 0;
while (fuel > 0) {
  fuel = fuel - 30;   // each second burns 30 units of fuel
  seconds++;
}
console.log("The fuel ran out after " + seconds + " seconds.");`
    },
    {
      id: 'star-pyramid', title: 'Star Pyramid', emoji: '⭐', level: 4, category: 'Loops',
      description: 'Nested loops build a staircase and a pyramid out of stars — try changing the height or the character.',
      html: '', css: '',
      js: `// ⭐ Star Pyramid
// Try changing: height to 3 or 8, or swap "*" for "#" or "🌟"
// (emojis are wider than letters, so the pyramid may wobble a bit!).

const height = 5;

// Shape 1: a staircase — row 1 has 1 star, row 2 has 2 stars...
for (let row = 1; row <= height; row++) {
  let line = "";
  for (let star = 1; star <= row; star++) {
    line += "*";
  }
  console.log(line);
}

console.log("");   // an empty line between the shapes

// Shape 2: a pyramid — some spaces first, then 1, 3, 5, 7... stars
for (let row = 1; row <= height; row++) {
  let line = "";
  for (let space = 1; space <= height - row; space++) {
    line += " ";
  }
  for (let star = 1; star <= row * 2 - 1; star++) {
    line += "*";
  }
  console.log(line);
}`
    },
    {
      id: 'times-table', title: 'Times Table', emoji: '✖️', level: 4, category: 'Loops',
      description: 'A for loop prints a whole times table and adds up the answers — try changing the table or making it go up to 20.',
      html: '', css: '',
      js: `// ✖️ Times Table
// Try changing: tableNumber to 7 (or 13!), or change 12 to 20 to go further.

const tableNumber = 6;

console.log("The " + tableNumber + " times table");
for (let i = 1; i <= 12; i++) {
  console.log(i + " x " + tableNumber + " = " + i * tableNumber);
}

// Bonus: add up all the answers in the table
let total = 0;
for (let i = 1; i <= 12; i++) {
  total += i * tableNumber;
}
console.log("All the answers added together: " + total);`
    },
    {
      id: 'fizz-buzz', title: 'Fizz Buzz', emoji: '🐝', level: 4, category: 'Loops',
      description: 'The classic counting game made with a loop, if/else and the remainder operator — try new numbers and words, or count to 50.',
      html: '', css: '',
      js: `// 🐝 Fizz Buzz
// Rules: count up. Say "Fizz" for multiples of 3, "Buzz" for multiples of 5,
// and "FizzBuzz" for multiples of both.
// Try changing: 3 and 5 to other numbers, the words, or count up to 50.

for (let n = 1; n <= 20; n++) {
  if (n % 3 === 0 && n % 5 === 0) {
    console.log("FizzBuzz");
  } else if (n % 3 === 0) {
    console.log("Fizz");
  } else if (n % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(n);
  }
}

// Why does the FizzBuzz check come FIRST? Try moving it to the end and see!`
    },

    /* ============================ LEVEL 5 ============================ */
    {
      id: 'function-greeter', title: 'Function Greeter', emoji: '🤝', level: 5, category: 'Functions',
      description: 'Functions with no inputs, one input, two inputs and a return value — try greeting your friends or adding a new language.',
      html: '', css: '',
      js: `// 🤝 Function Greeter
// Try changing: call greet() with your friends' names, or add a new language to sayHello.

// A function with no inputs
function wave() {
  console.log("👋 *waves*");
}

// A function with one input (a parameter called name)
function greet(name) {
  console.log("Hello, " + name + "! Welcome to the club.");
}

// A function with two inputs
function sayHello(name, language) {
  if (language === "French") {
    console.log("Bonjour, " + name + "!");
  } else if (language === "Spanish") {
    console.log("Hola, " + name + "!");
  } else if (language === "Swahili") {
    console.log("Jambo, " + name + "!");
  } else {
    console.log("Hello, " + name + "!");
  }
}

// A function that RETURNS an answer instead of printing it
function makeBadge(name, age) {
  return "⭐ " + name.toUpperCase() + " (age " + age + ") ⭐";
}

// Nothing happens until we CALL the functions:
wave();
greet("Priya");
greet("Leo");
sayHello("Amir", "French");
sayHello("Mei", "Swahili");

const badge = makeBadge("Noah", 11);
console.log(badge);`
    },
    {
      id: 'unit-converter', title: 'Unit Converter', emoji: '📏', level: 5, category: 'Functions',
      description: 'Little functions that return answers: centimetres, temperatures, minutes and miles — try new numbers or write your own converter.',
      html: '', css: '',
      js: `// 📏 Unit Converter
// Try changing: the numbers passed into each function,
// or write your own converter, like daysToHours(days).

function cmToMetres(cm) {
  return cm / 100;
}

function celsiusToFahrenheit(celsius) {
  return celsius * 9 / 5 + 32;
}

function minutesToHours(minutes) {
  const hours = Math.floor(minutes / 60);
  const left = minutes % 60;
  return hours + " hours and " + left + " minutes";
}

// An arrow function (Lesson 5.7): a shorter way to write the same kind of machine
const kmToMiles = (km) => km * 0.621;

console.log("150 cm is " + cmToMetres(150) + " metres");
console.log("25 °C is " + celsiusToFahrenheit(25) + " °F");
console.log("135 minutes is " + minutesToHours(135));
console.log("10 km is about " + Math.round(kmToMiles(10)) + " miles");

// Because the functions RETURN answers, we can use them in sums:
const totalMetres = cmToMetres(150) + cmToMetres(90);
console.log("Two jumps of 150 cm and 90 cm make " + totalMetres + " metres");`
    },
    {
      id: 'dice-roller', title: 'Dice Roller', emoji: '🎲', level: 5, category: 'Functions',
      description: 'Helper functions roll dice and describe each roll, with different results every run — try a 20-sided dice or more rolls.',
      html: '', css: '',
      js: `// 🎲 Dice Roller
// Try changing: the number of sides (try 20!) or how many turns there are.
// Every time you press Run you get different numbers — that is randomness.

// Returns a whole number from 1 to sides
function rollDie(sides) {
  // Math.random() gives a decimal from 0 up to (but not including) 1
  return Math.floor(Math.random() * sides) + 1;
}

// Returns a short description of a roll
function describeRoll(value, sides) {
  if (value === sides) {
    return value + " — top score!";
  } else if (value === 1) {
    return value + " — oh no, a one!";
  }
  return String(value);
}

const sides = 6;
let total = 0;
let topScores = 0;

for (let turn = 1; turn <= 5; turn++) {
  const roll = rollDie(sides);
  total += roll;
  if (roll === sides) {
    topScores++;
  }
  console.log("Roll " + turn + ": " + describeRoll(roll, sides));
}

console.log("Total: " + total);
console.log("Top scores rolled: " + topScores);`
    },

    /* ============================ LEVEL 6 ============================ */
    {
      id: 'high-score-list', title: 'High-Score List', emoji: '🏆', level: 6, category: 'Arrays',
      description: 'Arrays of players and scores with push, loops, includes and join to find the champion — try adding your own scores.',
      html: '', css: '',
      js: `// 🏆 High-Score List
// Try changing: push your own name and score, or remove the last one with pop().

const players = ["Maya", "Tariq", "Ella", "Sam"];
const scores = [120, 340, 95, 410];

// A new game finishes... add the player and score to the END of each list
players.push("Lina");
scores.push(275);

console.log("Players: " + players.join(", "));
console.log("Scores: " + scores.join(", "));
console.log("Number of games: " + scores.length);

// Find the best score with a loop
let best = scores[0];
let bestIndex = 0;
for (let i = 1; i < scores.length; i++) {
  if (scores[i] > best) {
    best = scores[i];
    bestIndex = i;
  }
}
console.log("🏆 Champion: " + players[bestIndex] + " with " + best);

// Work out the average with for...of
let total = 0;
for (const score of scores) {
  total += score;
}
console.log("Average score: " + Math.round(total / scores.length));

// Did anyone score exactly 95?
console.log("Was 95 scored? " + scores.includes(95));`
    },
    {
      id: 'class-register', title: 'Class Register', emoji: '📋', level: 6, category: 'Arrays',
      description: 'Take the register with a loop, includes, push, unshift, indexOf and slice — try changing who is absent or adding pupils.',
      html: '', css: '',
      js: `// 📋 Class Register
// Try changing: the names in the class, or who is absent today.

const pupils = ["Amir", "Ella", "Kofi", "Lina", "Mei", "Noah"];
const absent = ["Kofi", "Mei"];

console.log("Class size: " + pupils.length);

// Take the register
for (const pupil of pupils) {
  if (absent.includes(pupil)) {
    console.log(pupil + " ❌ absent");
  } else {
    console.log(pupil + " ✅ here");
  }
}

// A new pupil joins at the END of the list...
pupils.push("Zara");
// ...and one squeezes in at the very START
pupils.unshift("Tariq");
console.log("New list: " + pupils.join(", "));

// Where is Lina in the list? (Remember: counting starts at 0!)
console.log("Lina is at index " + pupils.indexOf("Lina"));

// The first three pupils in the list go to lunch first
console.log("First to lunch: " + pupils.slice(0, 3).join(", "));`
    },

    /* ============================ LEVEL 7 ============================ */
    {
      id: 'pet-object', title: 'Virtual Pet', emoji: '🐶', level: 7, category: 'Objects',
      description: 'An object with properties and methods that use this to look after a pet — try a new pet or calling feed() and play() more times.',
      html: '', css: '',
      js: `// 🐶 Virtual Pet
// Try changing: your pet's name and type, or call feed() and play() more times.

const pet = {
  name: "Biscuit",
  type: "dog",
  hunger: 5,      // 0 = full, 10 = starving
  happiness: 5,   // 0 = sad, 10 = super happy

  // Methods are functions that live inside an object.
  // "this" means "the object I belong to" — here, pet.
  feed: function () {
    this.hunger = this.hunger - 2;
    if (this.hunger < 0) {
      this.hunger = 0;
    }
    console.log(this.name + " munches some food. Hunger: " + this.hunger);
  },

  play: function () {
    this.happiness = this.happiness + 3;
    this.hunger = this.hunger + 1;
    console.log(this.name + " plays fetch! Happiness: " + this.happiness);
  },

  status: function () {
    console.log(this.name + " the " + this.type + " — hunger " + this.hunger + ", happiness " + this.happiness);
  }
};

console.log("Meet " + pet.name + "!");
pet.status();
pet.play();
pet.feed();
pet.feed();
pet.status();

// Add a brand-new property, then read it with bracket notation
pet.favouriteToy = "squeaky bone";
console.log(pet.name + " loves the " + pet["favouriteToy"] + ".");`
    },
    {
      id: 'character-sheet', title: 'Character Sheet', emoji: '🧙', level: 7, category: 'Objects',
      description: 'A game hero built from nested objects, an array backpack, a levelUp method and a for...in loop — try changing the stats or adding a teammate.',
      html: '', css: '',
      js: `// 🧙 Character Sheet
// Try changing: the hero's stats, add something to the backpack, or add a new team member.

const hero = {
  name: "Zara the Brave",
  level: 3,
  stats: {          // an object inside an object!
    strength: 7,
    speed: 9,
    magic: 4
  },
  backpack: ["sword", "map", "apple"],   // an array inside an object
  levelUp: function () {
    this.level++;
    this.stats.strength += 1;
    this.stats.magic += 2;
    console.log("✨ " + this.name + " reached level " + this.level + "!");
  }
};

console.log("Name: " + hero.name);
console.log("Level: " + hero.level);

// for...in visits every property name in the stats object
for (const statName in hero.stats) {
  console.log(statName + ": " + hero.stats[statName]);
}

hero.backpack.push("magic potion");
console.log("Backpack: " + hero.backpack.join(", "));

hero.levelUp();
console.log("Magic is now " + hero.stats.magic);

// An array of objects: the whole team
const team = [
  { name: "Leo", role: "archer" },
  { name: "Priya", role: "healer" }
];
for (const member of team) {
  console.log(member.name + " joins as the " + member.role + ".");
}`
    },

    /* ============================ LEVEL 8 ============================ */
    {
      id: 'colour-changer', title: 'Colour Changer', emoji: '🎨', level: 8, category: 'DOM',
      description: 'Buttons change a card\'s colour with style and switch dark mode with classList — try new colour names or another button.',
      html: `<div class="card" id="card">
  <h1>🎨 Colour Changer</h1>
  <p id="message">Click a button to paint the card!</p>
  <div class="buttons">
    <button id="pinkBtn" class="paint">Pink</button>
    <button id="blueBtn" class="paint">Blue</button>
    <button id="greenBtn" class="paint">Green</button>
    <button id="randomBtn" class="paint">🎲 Surprise me</button>
    <button id="darkBtn">🌙 Dark mode</button>
  </div>
</div>`,
      css: `body {
  font-family: system-ui, sans-serif;
  background: #eef2f7;
  display: flex;
  justify-content: center;
  padding: 24px;
  margin: 0;
}
.card {
  background: white;
  color: #1e293b;
  padding: 24px 28px;
  border-radius: 18px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.12);
  text-align: center;
  max-width: 440px;
  transition: background-color 0.4s, color 0.4s;
}
h1 {
  margin-top: 0;
}
.buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
}
button {
  font-size: 16px;
  padding: 10px 16px;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  background: #334155;
  color: white;
}
button:hover {
  transform: scale(1.05);
}
#pinkBtn { background: hotpink; }
#blueBtn { background: royalblue; }
#greenBtn { background: seagreen; }
#randomBtn { background: darkorange; }
/* The class that JavaScript switches on and off */
.card.dark {
  color: #f8fafc;
  outline: 4px solid #0f172a;
}`,
      js: `// 🎨 Colour Changer
// Try changing: the colours (try "gold" or "#ffcc00"), or add a new button in the HTML panel.

const card = document.getElementById("card");
const message = document.getElementById("message");
const surpriseColours = ["gold", "orchid", "salmon", "lightskyblue", "lightgreen", "orange", "turquoise"];

// One function does the painting, so every button can use it
function paint(colour) {
  card.style.backgroundColor = colour;
  message.textContent = "The card is now " + colour + "!";
}

document.getElementById("pinkBtn").addEventListener("click", function () {
  paint("pink");
});

document.getElementById("blueBtn").addEventListener("click", function () {
  paint("lightblue");
});

document.getElementById("greenBtn").addEventListener("click", function () {
  paint("palegreen");
});

document.getElementById("randomBtn").addEventListener("click", function () {
  const index = Math.floor(Math.random() * surpriseColours.length);
  paint(surpriseColours[index]);
});

// classList.toggle adds the "dark" class if it is missing, or removes it if it is there
document.getElementById("darkBtn").addEventListener("click", function () {
  card.classList.toggle("dark");
  if (card.classList.contains("dark")) {
    paint("#1e293b");
  } else {
    paint("white");
  }
});`
    },
    {
      id: 'click-counter', title: 'Click Counter', emoji: '👆', level: 8, category: 'DOM',
      description: 'A big button counts clicks, updates the page with textContent and turns hot with classList — try new milestones or a minus button.',
      html: `<div class="counter">
  <p class="label">Clicks</p>
  <p id="count" class="count">0</p>
  <button id="clickBtn" class="big">Click me!</button>
  <button id="resetBtn">Reset</button>
  <p id="message" class="message"></p>
</div>`,
      css: `body {
  font-family: system-ui, sans-serif;
  background: linear-gradient(135deg, #fde68a, #fca5a5);
  min-height: 100vh;
  margin: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}
.counter {
  background: white;
  padding: 24px 36px;
  border-radius: 20px;
  text-align: center;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}
.label {
  margin: 0;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: #64748b;
}
.count {
  font-size: 72px;
  font-weight: bold;
  margin: 8px 0 16px;
  color: #0f172a;
  transition: color 0.3s, transform 0.3s;
}
/* JavaScript adds this class when the count gets high */
.count.hot {
  color: #dc2626;
  transform: scale(1.15);
}
button {
  font-size: 16px;
  padding: 10px 18px;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  background: #e2e8f0;
}
button.big {
  background: #2563eb;
  color: white;
  font-size: 20px;
}
button:active {
  transform: scale(0.95);
}
.message {
  min-height: 24px;
  font-weight: bold;
}`,
      js: `// 👆 Click Counter
// Try changing: the milestone numbers and messages, or add a "-1" button.

let clicks = 0;
const countText = document.getElementById("count");
const message = document.getElementById("message");

// Show the current number of clicks on the page
function showCount() {
  countText.textContent = clicks;

  if (clicks >= 20) {
    countText.classList.add("hot");
  } else {
    countText.classList.remove("hot");
  }

  if (clicks === 0) {
    message.textContent = "Go on, click it!";
  } else if (clicks < 10) {
    message.textContent = "Nice start!";
  } else if (clicks < 20) {
    message.textContent = "🔥 Double figures!";
  } else {
    message.textContent = "🚀 Click champion!";
  }
}

document.getElementById("clickBtn").addEventListener("click", function () {
  clicks++;
  showCount();
});

document.getElementById("resetBtn").addEventListener("click", function () {
  clicks = 0;
  showCount();
});

showCount();`
    },
    {
      id: 'magic-8-ball', title: 'Magic 8-Ball', emoji: '🎱', level: 8, category: 'DOM',
      description: 'Type a yes/no question, shake the ball and get a random answer from an array — try adding your own answers.',
      html: `<div class="app">
  <h1>🎱 Magic 8-Ball</h1>
  <input id="question" type="text" placeholder="Ask a yes or no question...">
  <button id="askBtn">Shake the ball</button>
  <div id="ball" class="ball">
    <div class="window"><span id="answer">8</span></div>
  </div>
</div>`,
      css: `body {
  font-family: system-ui, sans-serif;
  background: #1e1b4b;
  color: white;
  margin: 0;
  padding: 20px;
}
.app {
  max-width: 360px;
  margin: 0 auto;
  text-align: center;
}
input {
  width: 100%;
  box-sizing: border-box;
  font-size: 16px;
  padding: 10px;
  border-radius: 10px;
  border: none;
  margin-bottom: 10px;
}
button {
  font-size: 16px;
  padding: 10px 18px;
  border: none;
  border-radius: 10px;
  background: #a78bfa;
  color: #1e1b4b;
  font-weight: bold;
  cursor: pointer;
}
.ball {
  width: 200px;
  height: 200px;
  margin: 24px auto 0;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #555, #000 70%);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.6s;
}
/* JavaScript switches this class on and off, so the ball spins every time */
.ball.spin {
  transform: rotate(360deg);
}
.window {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: #1d4ed8;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px;
  box-sizing: border-box;
  font-size: 14px;
  font-weight: bold;
}`,
      js: `// 🎱 Magic 8-Ball
// Try changing: add your own answers to the answers array, or change the ball's colours in the CSS.

const answers = [
  "Yes, definitely!",
  "No way!",
  "Ask again later...",
  "It is certain.",
  "Very doubtful.",
  "Maybe... if you tidy your room.",
  "The stars say yes ✨",
  "Hmm, I am not sure."
];

const questionBox = document.getElementById("question");
const ball = document.getElementById("ball");
const answerText = document.getElementById("answer");
const askBtn = document.getElementById("askBtn");

askBtn.addEventListener("click", function () {
  const question = questionBox.value.trim();

  if (question === "") {
    answerText.textContent = "Ask me a question first!";
    return;
  }

  const index = Math.floor(Math.random() * answers.length);
  answerText.textContent = answers[index];
  ball.classList.toggle("spin");   // spin the ball round

  console.log("You asked: " + question);
  console.log("The ball says: " + answers[index]);
});

// Pressing Enter in the box does the same as clicking the button
questionBox.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    askBtn.click();
  }
});`
    },
    {
      id: 'arrow-mover', title: 'Arrow-Key Mover', emoji: '🕹️', level: 8, category: 'DOM',
      description: 'Steer a rocket with the arrow keys using a keydown listener and style changes, and collect stars — try a different step size or player.',
      html: `<p class="help">Click inside the game area, then use the <strong>arrow keys</strong> to fly the rocket to the star.</p>
<div id="stage" class="stage" tabindex="0">
  <div id="player" class="sprite">🚀</div>
  <div id="star" class="sprite">⭐</div>
</div>
<p id="score" class="score">Stars: 0</p>`,
      css: `body {
  font-family: system-ui, sans-serif;
  background: #0f172a;
  color: #e2e8f0;
  text-align: center;
  margin: 0;
  padding: 12px;
}
.help {
  margin: 4px 0 12px;
}
.stage {
  position: relative;
  width: 300px;
  height: 220px;
  margin: 0 auto;
  background: radial-gradient(circle at 30% 20%, #1e3a8a, #020617);
  border: 3px solid #38bdf8;
  border-radius: 12px;
  overflow: hidden;
  outline: none;
}
.stage:focus {
  border-color: #facc15;
}
.sprite {
  position: absolute;
  width: 40px;
  height: 40px;
  font-size: 30px;
  line-height: 40px;
  text-align: center;
  transition: left 0.1s, top 0.1s;
}
.score {
  font-size: 22px;
  font-weight: bold;
}`,
      js: `// 🕹️ Arrow-Key Mover
// Try changing: step (how far the rocket moves), the player emoji in the HTML,
// or the colours of the game area in the CSS.

const player = document.getElementById("player");
const star = document.getElementById("star");
const scoreText = document.getElementById("score");

const step = 20;    // pixels moved for each key press
const maxX = 260;   // game area width (300) minus the sprite size (40)
const maxY = 180;   // game area height (220) minus the sprite size (40)

let x = 0;
let y = 0;
let starX = 140;
let starY = 100;
let stars = 0;

// Move the sprites on the page to match the numbers in our variables
function draw() {
  player.style.left = x + "px";
  player.style.top = y + "px";
  star.style.left = starX + "px";
  star.style.top = starY + "px";
  scoreText.textContent = "Stars: " + stars;
}

// Put the star somewhere new (but not right on top of the rocket)
function moveStar() {
  do {
    starX = Math.floor(Math.random() * (maxX + 1));
    starY = Math.floor(Math.random() * (maxY + 1));
  } while (Math.abs(starX - x) < 60 && Math.abs(starY - y) < 60);
}

document.addEventListener("keydown", function (event) {
  if (event.key === "ArrowRight") {
    x = x + step;
  } else if (event.key === "ArrowLeft") {
    x = x - step;
  } else if (event.key === "ArrowUp") {
    y = y - step;
  } else if (event.key === "ArrowDown") {
    y = y + step;
  } else {
    return;   // ignore every other key
  }
  event.preventDefault();   // stop the arrow keys from scrolling the page

  // Keep the rocket inside the game area
  if (x < 0) {
    x = 0;
  }
  if (x > maxX) {
    x = maxX;
  }
  if (y < 0) {
    y = 0;
  }
  if (y > maxY) {
    y = maxY;
  }

  // Close enough to the star? Collect it!
  if (Math.abs(x - starX) < 30 && Math.abs(y - starY) < 30) {
    stars++;
    moveStar();
  }

  draw();
});

document.getElementById("stage").focus();
draw();`
    },

    /* ============================ LEVEL 9 ============================ */
    {
      id: 'mad-libs', title: 'Mad Libs', emoji: '📝', level: 9, category: 'Modern JS',
      description: 'Template literals and destructuring turn a list of words into a silly story — try swapping in the strangest words you can think of.',
      html: '', css: '',
      js: `// 📝 Mad Libs
// Try changing: the words in the words object — the sillier the better! Then press Run.

const words = {
  hero: "Tariq",
  animal: "giraffe",
  food: "spaghetti",
  place: "the school library",
  number: 47,
  verb: "breakdance"
};

// Destructuring (Lesson 9.2): unpack every word into its own variable in one line
const { hero, animal, food, place, number, verb } = words;

// A template literal (Lesson 9.1) uses backticks and \${ } placeholders.
// It can even run over several lines!
const story = \`One sunny morning, \${hero} found a \${animal} eating \${food} in \${place}.
"What are you doing here?" asked \${hero}.
"I came to \${verb} with \${number} of my friends!" replied the \${animal}.
\${hero} laughed so much that \${number * 2} people turned round to look.\`;

console.log(story);
console.log(\`(Your story is \${story.length} characters long.)\`);`
    },
    {
      id: 'shopping-map-filter', title: 'Map & Filter Shopping', emoji: '🛒', level: 9, category: 'Modern JS',
      description: 'map(), filter() and reduce() label, sort out and total a shopping basket — try changing prices, items or the budget.',
      html: '', css: '',
      js: `// 🛒 Map & Filter Shopping
// Try changing: the prices, add a new item to the basket, or change the budget.

const basket = [
  { item: "apples", price: 3, healthy: true },
  { item: "crisps", price: 2, healthy: false },
  { item: "bananas", price: 2, healthy: true },
  { item: "chocolate", price: 4, healthy: false },
  { item: "carrots", price: 2, healthy: true }
];

// map(): change EVERY item into something new (here, a label)
const labels = basket.map((thing) => \`\${thing.item} (\${thing.price} coins)\`);
console.log("In the basket:", labels);

// filter(): keep only the items that pass a test
const healthyFood = basket.filter((thing) => thing.healthy);
console.log("Healthy items:", healthyFood.map((thing) => thing.item));

// filter() then map(): the names of things costing 2 coins or less
const cheapThings = basket.filter((thing) => thing.price <= 2).map((thing) => thing.item);
console.log("2 coins or less:", cheapThings);

// reduce(): boil the whole list down to ONE number — the total
const total = basket.reduce((sum, thing) => sum + thing.price, 0);
console.log(\`Total: \${total} coins\`);

const budget = 10;
if (total <= budget) {
  console.log(\`✅ Within budget! You have \${budget - total} coins left.\`);
} else {
  console.log(\`❌ Over budget by \${total - budget} coins. Put something back!\`);
}`
    },
    {
      id: 'pizza-promise', title: 'Promise Pizza Order', emoji: '🍕', level: 9, category: 'Modern JS',
      description: 'Promises, setTimeout and async/await order a pizza that arrives later — try changing the waiting times or breaking the oven.',
      html: '', css: '',
      js: `// 🍕 Promise Pizza Order
// Try changing: the waiting times (1000 milliseconds = 1 second), the topping,
// or set ovenWorking to false to see what happens when a promise is REJECTED.

const ovenWorking = true;

// A helper that returns a promise which finishes after some milliseconds
function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

// Baking takes time, so bakePizza returns a PROMISE:
// "I will give you a pizza later... or tell you what went wrong."
function bakePizza(topping) {
  return new Promise((resolve, reject) => {
    console.log(\`🔥 Baking a \${topping} pizza...\`);
    setTimeout(() => {
      if (ovenWorking) {
        resolve(\`a hot \${topping} pizza 🍕\`);
      } else {
        reject(new Error("the oven is broken"));
      }
    }, 1500);
  });
}

// async/await lets us write the waiting steps in order, like a story
async function orderPizza() {
  try {
    console.log("📞 Order placed!");
    await wait(1000);
    console.log("🧾 The shop accepted the order.");
    const pizza = await bakePizza("veggie");
    console.log("🛵 Out for delivery...");
    await wait(1000);
    console.log(\`🚪 Ding dong! Here is \${pizza}.\`);
  } catch (error) {
    console.log(\`😢 Sorry, no pizza today: \${error.message}.\`);
  }
}

orderPizza();
// This line runs straight away — it does not wait for the pizza!
console.log("⏳ While we wait, let us set the table...");`
    },
    {
      id: 'notes-storage', title: 'Local Storage Notes', emoji: '🗒️', level: 9, category: 'Modern JS',
      description: 'A notes app that saves to local storage with JSON and try/catch, so notes come back after Run — try changing the storage key or adding a "done" tick.',
      html: `<div class="notes-app">
  <h1>🗒️ My Notes</h1>
  <div class="row">
    <input id="noteInput" type="text" placeholder="Type a note and press Enter...">
    <button id="addBtn">Add</button>
  </div>
  <ul id="noteList" class="note-list"></ul>
  <button id="clearBtn" class="clear">Clear all</button>
  <p id="statusText" class="status"></p>
</div>`,
      css: `body {
  font-family: system-ui, sans-serif;
  background: #fef9c3;
  margin: 0;
  padding: 20px;
  color: #422006;
}
.notes-app {
  max-width: 420px;
  margin: 0 auto;
}
h1 {
  margin-top: 0;
}
.row {
  display: flex;
  gap: 8px;
}
input {
  flex: 1;
  font-size: 16px;
  padding: 10px;
  border: 2px solid #facc15;
  border-radius: 10px;
}
button {
  font-size: 16px;
  padding: 10px 14px;
  border: none;
  border-radius: 10px;
  background: #ca8a04;
  color: white;
  cursor: pointer;
}
.note-list {
  list-style: none;
  padding: 0;
}
.note-list li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: white;
  padding: 10px 12px;
  margin-bottom: 8px;
  border-radius: 10px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
}
.note-list .delete {
  background: #fecaca;
  color: #7f1d1d;
  padding: 4px 10px;
}
.clear {
  background: #78350f;
}
.status {
  font-size: 14px;
}`,
      js: `// 🗒️ Local Storage Notes
// Try changing: the STORAGE_KEY name, or add a "done" tick button to each note.
// Notes are saved in the browser's local storage, so they come back when you press Run again.
// Some sandboxed playgrounds block storage — then notes only last until the next Run.

const STORAGE_KEY = "academy-notes";
const noteInput = document.getElementById("noteInput");
const noteList = document.getElementById("noteList");
const statusText = document.getElementById("statusText");

// Check safely whether local storage is allowed here
let canSave = true;
try {
  localStorage.setItem("academy-test", "ok");
  localStorage.removeItem("academy-test");
} catch (error) {
  canSave = false;
}

function loadNotes() {
  if (!canSave) {
    return [];
  }
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === null) {
      return [];                 // nothing saved yet
    }
    return JSON.parse(saved);    // turn the saved text back into an array
  } catch (error) {
    return [];                   // the saved text was broken, so start fresh
  }
}

let notes = loadNotes();

function saveNotes() {
  if (canSave) {
    // local storage only holds text, so the array becomes JSON text first
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }
}

function showNotes() {
  noteList.textContent = "";     // empty the list, then rebuild it
  notes.forEach((note, index) => {
    const item = document.createElement("li");
    const text = document.createElement("span");
    text.textContent = note;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "✖";
    deleteBtn.className = "delete";
    deleteBtn.addEventListener("click", () => {
      notes = notes.filter((n, i) => i !== index);   // keep every note except this one
      saveNotes();
      showNotes();
    });

    item.appendChild(text);
    item.appendChild(deleteBtn);
    noteList.appendChild(item);
  });

  if (canSave) {
    statusText.textContent = \`💾 \${notes.length} note(s) saved in local storage.\`;
  } else {
    statusText.textContent = "⚠️ Storage is blocked here, so notes will vanish when you press Run again.";
  }
}

function addNote() {
  const text = noteInput.value.trim();
  if (text === "") {
    return;
  }
  notes = [...notes, text];   // spread: a new array with the old notes plus the new one
  noteInput.value = "";
  saveNotes();
  showNotes();
}

document.getElementById("addBtn").addEventListener("click", addNote);
noteInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addNote();
  }
});
document.getElementById("clearBtn").addEventListener("click", () => {
  notes = [];
  saveNotes();
  showNotes();
});

showNotes();`
    },
    {
      id: 'weather-fetch', title: 'Live Weather', emoji: '🌦️', level: 9, category: 'Modern JS',
      description: 'fetch() with async/await and try/catch gets real live weather from the internet — try putting in the latitude and longitude of your own town.',
      html: `<div class="weather">
  <h1>🌦️ Live Weather</h1>
  <p id="place" class="place">London</p>
  <div class="reading">
    <span id="emoji" class="emoji">⏳</span>
    <span id="temp" class="temp">--</span><span class="unit">°C</span>
  </div>
  <p id="wind">💨 Wind: -- km/h</p>
  <button id="refreshBtn">🔄 Refresh</button>
  <p id="statusText" class="status">Getting ready...</p>
</div>`,
      css: `body {
  font-family: system-ui, sans-serif;
  background: linear-gradient(160deg, #38bdf8, #6366f1);
  color: white;
  margin: 0;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}
.weather {
  background: rgba(255, 255, 255, 0.18);
  padding: 20px 32px;
  border-radius: 24px;
  text-align: center;
  max-width: 340px;
}
h1 {
  margin: 0 0 4px;
}
.place {
  font-size: 22px;
  margin: 0;
}
.reading {
  font-size: 64px;
  font-weight: bold;
  margin: 8px 0;
}
.unit {
  font-size: 28px;
  vertical-align: top;
}
.emoji {
  font-size: 48px;
  margin-right: 8px;
}
button {
  font-size: 16px;
  padding: 10px 18px;
  border: none;
  border-radius: 12px;
  background: white;
  color: #4338ca;
  font-weight: bold;
  cursor: pointer;
}
.status {
  font-size: 14px;
  opacity: 0.9;
}`,
      js: `// 🌦️ Live Weather (needs the internet)
// Try changing: the place — look up the latitude and longitude of your own town.
// This uses the free Open-Meteo weather service: no key or sign-up needed.

const place = { name: "London", latitude: 51.5, longitude: -0.12 };

const placeText = document.getElementById("place");
const emojiText = document.getElementById("emoji");
const tempText = document.getElementById("temp");
const windText = document.getElementById("wind");
const statusText = document.getElementById("statusText");

// Pick an emoji to match the temperature
function weatherEmoji(temperature) {
  if (temperature < 5) {
    return "🥶";
  } else if (temperature < 15) {
    return "🧥";
  } else if (temperature < 22) {
    return "🙂";
  }
  return "😎";
}

async function getWeather() {
  const { name, latitude, longitude } = place;
  const url = \`https://api.open-meteo.com/v1/forecast?latitude=\${latitude}&longitude=\${longitude}&current=temperature_2m,wind_speed_10m\`;

  placeText.textContent = name;
  statusText.textContent = "⏳ Fetching the latest weather...";

  try {
    const response = await fetch(url);          // wait for the server to answer
    if (!response.ok) {
      throw new Error(\`the weather service replied with error \${response.status}\`);
    }
    const data = await response.json();         // wait for the JSON to be unpacked
    const temperature = data.current.temperature_2m;
    const wind = data.current.wind_speed_10m;

    emojiText.textContent = weatherEmoji(temperature);
    tempText.textContent = Math.round(temperature);
    windText.textContent = \`💨 Wind: \${wind} km/h\`;
    statusText.textContent = \`✅ Updated at \${new Date().toLocaleTimeString()}\`;
    console.log("Weather data:", data.current);
  } catch (error) {
    // No internet, a typo in the URL, or the service is down: show a kind message
    emojiText.textContent = "😕";
    tempText.textContent = "--";
    statusText.textContent = \`Could not get the weather (\${error.message}). Check the internet and press Refresh.\`;
    console.log("Something went wrong:", error.message);
  }
}

document.getElementById("refreshBtn").addEventListener("click", getWeather);
getWeather();`
    },

    /* ============================ LEVEL 10 ============================ */
    {
      id: 'emoji-rain', title: 'Emoji Rain', emoji: '🌧️', level: 10, category: 'Games & Apps',
      description: 'setInterval and createElement make emojis rain down the screen, and you can click them to pop them — try new emojis or a faster storm.',
      html: `<div id="sky" class="sky">
  <div class="controls">
    <button id="startBtn">🌧️ Start the rain</button>
    <button id="stopBtn">⏹️ Stop</button>
    <span id="counter" class="counter">Drops: 0 · Popped: 0</span>
  </div>
</div>`,
      css: `body {
  font-family: system-ui, sans-serif;
  margin: 0;
  padding: 12px;
  background: #0b1120;
}
.sky {
  position: relative;
  height: 320px;
  overflow: hidden;
  border-radius: 16px;
  background: linear-gradient(#1e3a8a, #60a5fa);
}
.controls {
  position: relative;
  z-index: 2;
  padding: 10px;
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;
}
button {
  font-size: 15px;
  padding: 8px 14px;
  border: none;
  border-radius: 10px;
  background: white;
  cursor: pointer;
}
.counter {
  color: white;
  font-weight: bold;
}
/* Each falling emoji. JavaScript sets its left position, size and speed. */
.drop {
  position: absolute;
  top: -50px;
  cursor: pointer;
  user-select: none;
  animation-name: fall;
  animation-timing-function: linear;
  animation-fill-mode: forwards;
}
@keyframes fall {
  to {
    transform: translateY(400px) rotate(360deg);
  }
}`,
      js: `// 🌧️ Emoji Rain
// Try changing: the emojis in the list, how often a new drop appears (200 milliseconds),
// or how fast they fall. Bonus: click a falling emoji to pop it!

const sky = document.getElementById("sky");
const counter = document.getElementById("counter");
const emojis = ["🍕", "⭐", "🐱", "🎈", "❄️", "🍩", "🌈", "⚽"];

let rainTimer = null;   // holds the setInterval "ticket" so we can stop it later
let drops = 0;
let popped = 0;

function updateCounter() {
  counter.textContent = \`Drops: \${drops} · Popped: \${popped}\`;
}

function makeDrop() {
  const drop = document.createElement("span");
  drop.className = "drop";
  drop.textContent = emojis[Math.floor(Math.random() * emojis.length)];
  drop.style.left = \`\${Math.random() * 92}%\`;
  drop.style.fontSize = \`\${20 + Math.random() * 24}px\`;
  drop.style.animationDuration = \`\${2 + Math.random() * 3}s\`;

  // When the fall animation finishes, tidy the drop away
  drop.addEventListener("animationend", () => drop.remove());

  // Click a drop to pop it
  drop.addEventListener("click", () => {
    popped++;
    updateCounter();
    drop.remove();
  });

  sky.appendChild(drop);
  drops++;
  updateCounter();
}

function startRain() {
  if (rainTimer === null) {                  // only start if it is not already raining
    rainTimer = setInterval(makeDrop, 200);  // make a new drop every 200 milliseconds
  }
}

function stopRain() {
  clearInterval(rainTimer);
  rainTimer = null;
}

document.getElementById("startBtn").addEventListener("click", startRain);
document.getElementById("stopBtn").addEventListener("click", stopRain);
startRain();`
    },
    {
      id: 'digital-clock', title: 'Digital Clock', emoji: '⏰', level: 10, category: 'Games & Apps',
      description: 'A live clock that ticks every second with setInterval and Date, with a 12/24-hour switch — try new colours or showing the seconds differently.',
      html: `<div class="clock">
  <div id="time" class="time">00:00:00</div>
  <div id="date" class="date">Loading the date...</div>
  <button id="modeBtn">Switch to 12-hour</button>
</div>`,
      css: `body {
  font-family: system-ui, sans-serif;
  background: #020617;
  margin: 0;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}
.clock {
  text-align: center;
  padding: 28px 36px;
  border-radius: 24px;
  background: #0f172a;
  box-shadow: 0 0 30px rgba(34, 211, 238, 0.35);
}
.time {
  font-family: "Courier New", monospace;
  font-size: 56px;
  font-weight: bold;
  color: #22d3ee;
  letter-spacing: 2px;
}
.date {
  color: #a5f3fc;
  font-size: 18px;
  margin: 8px 0 16px;
}
button {
  font-size: 15px;
  padding: 8px 16px;
  border: none;
  border-radius: 10px;
  background: #22d3ee;
  color: #083344;
  font-weight: bold;
  cursor: pointer;
}`,
      js: `// ⏰ Digital Clock
// Try changing: the colours in the CSS, or the date format at the bottom of updateClock.
// setInterval runs updateClock once every 1000 milliseconds (1 second).

const timeText = document.getElementById("time");
const dateText = document.getElementById("date");
const modeBtn = document.getElementById("modeBtn");

const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const months = ["January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"];

let use24Hour = true;

// Turn 7 into "07" so the clock always shows two digits
function twoDigits(number) {
  return String(number).padStart(2, "0");
}

function updateClock() {
  const now = new Date();
  let hours = now.getHours();
  let ending = "";

  if (!use24Hour) {
    if (hours >= 12) {
      ending = " pm";
    } else {
      ending = " am";
    }
    hours = hours % 12;
    if (hours === 0) {
      hours = 12;   // midnight and midday show as 12, not 0
    }
  }

  timeText.textContent = \`\${twoDigits(hours)}:\${twoDigits(now.getMinutes())}:\${twoDigits(now.getSeconds())}\${ending}\`;
  dateText.textContent = \`\${days[now.getDay()]} \${now.getDate()} \${months[now.getMonth()]} \${now.getFullYear()}\`;
}

modeBtn.addEventListener("click", () => {
  use24Hour = !use24Hour;
  if (use24Hour) {
    modeBtn.textContent = "Switch to 12-hour";
  } else {
    modeBtn.textContent = "Switch to 24-hour";
  }
  updateClock();   // update straight away instead of waiting for the next tick
});

updateClock();
setInterval(updateClock, 1000);`
    },
    {
      id: 'canvas-drawing', title: 'Canvas Drawing Pad', emoji: '🖌️', level: 10, category: 'Games & Apps',
      description: 'Draw with the mouse (or a finger) on a canvas, pick colours and brush sizes, or switch on rainbow mode — try changing the starting colour and size.',
      html: `<div class="toolbar">
  <label>Colour <input id="colour" type="color" value="#ff4d6d"></label>
  <label>Size <input id="size" type="range" min="2" max="40" value="8"> <span id="sizeLabel">8</span></label>
  <label><input id="rainbow" type="checkbox"> 🌈 Rainbow</label>
  <button id="clearBtn">🧽 Clear</button>
</div>
<canvas id="pad" width="480" height="300"></canvas>
<p class="tip">Press and drag on the white area to draw.</p>`,
      css: `body {
  font-family: system-ui, sans-serif;
  background: #f5f3ff;
  margin: 0;
  padding: 12px;
  text-align: center;
  color: #3b0764;
}
.toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  justify-content: center;
  align-items: center;
  margin-bottom: 10px;
}
button {
  font-size: 15px;
  padding: 6px 14px;
  border: none;
  border-radius: 10px;
  background: #7c3aed;
  color: white;
  cursor: pointer;
}
canvas {
  background: white;
  border: 3px solid #a78bfa;
  border-radius: 12px;
  max-width: 100%;
  touch-action: none;   /* stops the page scrolling while you draw with a finger */
  cursor: crosshair;
}
.tip {
  font-size: 14px;
}`,
      js: `// 🖌️ Canvas Drawing Pad
// Try changing: the starting colour and size in the HTML panel, the rainbow speed (hue + 4),
// or the canvas size. Press and drag on the white area to draw.

const canvas = document.getElementById("pad");
const ctx = canvas.getContext("2d");   // the "pen" we draw with
const colourPicker = document.getElementById("colour");
const sizeSlider = document.getElementById("size");
const sizeLabel = document.getElementById("sizeLabel");
const rainbowBox = document.getElementById("rainbow");

let drawing = false;
let lastX = 0;
let lastY = 0;
let hue = 0;   // for rainbow mode: 0–360 around the colour wheel

function clearPad() {
  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

// Choose the colour for the next bit of line
function currentColour() {
  if (rainbowBox.checked) {
    hue = (hue + 4) % 360;
    return \`hsl(\${hue}, 90%, 55%)\`;
  }
  return colourPicker.value;
}

// The canvas may be shown bigger or smaller than its real size, so scale the pointer position
function getPosition(event) {
  const box = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - box.left) * (canvas.width / box.width),
    y: (event.clientY - box.top) * (canvas.height / box.height)
  };
}

function drawDot(x, y) {
  ctx.fillStyle = currentColour();
  ctx.beginPath();
  ctx.arc(x, y, Number(sizeSlider.value) / 2, 0, Math.PI * 2);
  ctx.fill();
}

function drawLine(fromX, fromY, toX, toY) {
  ctx.strokeStyle = currentColour();
  ctx.lineWidth = Number(sizeSlider.value);
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(fromX, fromY);
  ctx.lineTo(toX, toY);
  ctx.stroke();
}

canvas.addEventListener("pointerdown", (event) => {
  drawing = true;
  const { x, y } = getPosition(event);
  lastX = x;
  lastY = y;
  drawDot(x, y);
});

canvas.addEventListener("pointermove", (event) => {
  if (!drawing) {
    return;
  }
  const { x, y } = getPosition(event);
  drawLine(lastX, lastY, x, y);
  lastX = x;
  lastY = y;
});

// Stop drawing when the button is let go or the pointer leaves the pad
canvas.addEventListener("pointerup", () => {
  drawing = false;
});
canvas.addEventListener("pointerleave", () => {
  drawing = false;
});

sizeSlider.addEventListener("input", () => {
  sizeLabel.textContent = sizeSlider.value;
});
document.getElementById("clearBtn").addEventListener("click", clearPad);

clearPad();
console.log("🖌️ Ready to draw!");`
    }
  ];
})();
