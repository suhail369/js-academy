JSA.project({
  id: 'l7-p',
  title: 'Football Card Collection',
  emoji: '⚽',
  difficulty: 'Intermediate',
  story: 'Maya has a shoebox full of football player cards, and it is getting out of hand. She can never find the card she wants, and her friends keep arguing about who has the best player. Your mission: build a **digital card collection** in JavaScript that can add new cards, search for a player, find the top-rated card, count players by position, and print any card in a smart layout.',
  objective: 'Build a console program where one `collection` object holds an **array of card objects** plus **methods** that use `this` to manage them. It practises everything in Level 7: creating objects, properties and values, dot and bracket notation, changing data, methods with `this`, nested data (an array of objects inside an object), `for...in`, and searching and counting with loops.',
  concepts: [
    'objects and properties',
    'an array of objects',
    'methods and `this`',
    'dot and bracket notation',
    'searching with a `for...of` loop',
    'counting with an object and `for...in`',
    'if / else if and return values'
  ],
  requirements: [
    'A `collection` object must have an `owner` and a `cards` array holding at least three card objects, each with `name`, `position`, `team` and `rating`.',
    '`collection.addCard(name, position, team, rating)` must create a new card object, push it into the collection, and print `Added: <name> (<position>, <rating>)`.',
    '`collection.findCard(name)` must return the matching card even if the capital letters are different, or `null` if no card matches.',
    '`collection.bestCard()` must return the card with the highest rating.',
    '`collection.countByPosition()` must return an object counting the cards for each of the four positions: Goalkeeper, Defender, Midfielder and Forward.',
    '`collection.printCard(card)` must print the card in the layout shown, including a tier label: LEGEND (90+), GOLD (85+), SILVER (80+) or BRONZE.',
    'All the methods must use `this` to reach the collection\'s own `cards` (and its other methods).'
  ],
  steps: [
    {
      title: '1. Design a card',
      text: 'Each card is an **object** with four properties. Look at the three starter cards: `name` and `team` are strings, `position` is one of four strings, and `rating` is a number (so we can compare ratings). All the cards live in an **array** called `cards`, inside the `collection` object — an array of objects, nested inside an object.',
      code: `{ name: "Kofi Blaze", position: "Forward", team: "Seaview Sharks", rating: 88 }`
    },
    {
      title: '2. addCard: build and push',
      text: 'Inside `addCard`, use the four parameters as the values of a brand-new card object. Then push it into **this** collection\'s cards with `this.cards.push(card)`. Finally, print a confirmation line. Test it: after adding three cards, `collection.cards.length` should be 6.',
      code: `addCard(name, position, team, rating) {
  const card = { name: name, position: position, team: team, rating: rating };
  this.cards.push(card);
  console.log("Added: " + name + " (" + position + ", " + rating + ")");
},`
    },
    {
      title: '3. findCard: search the array',
      text: 'Loop through `this.cards` with `for...of`. Compare each card\'s name with the name you are looking for. To ignore capital letters, change **both** to lower case with `toLowerCase()` before comparing. If they match, `return card` straight away. Only **after** the loop — when every card has been checked — `return null`.',
      code: `findCard(name) {
  for (const card of this.cards) {
    if (card.name.toLowerCase() === name.toLowerCase()) {
      return card;
    }
  }
  return null;
},`
    },
    {
      title: '4. bestCard: keep the best so far',
      text: 'Start by assuming the first card is the best. Then loop through all the cards; whenever a card has a **higher** rating than the best so far, it becomes the new best. Return the best card object at the end.',
      code: `bestCard() {
  let best = this.cards[0];
  for (const card of this.cards) {
    if (card.rating > best.rating) {
      best = card;
    }
  }
  return best;
},`
    },
    {
      title: '5. countByPosition: an object as a scoreboard',
      text: 'Make a `counts` object with all four positions starting at 0. Then, for each card, add 1 to the count for **that card\'s position**. The key comes from the card, so you need **bracket notation**: `counts[card.position]++`.',
      code: `countByPosition() {
  const counts = { Goalkeeper: 0, Defender: 0, Midfielder: 0, Forward: 0 };
  for (const card of this.cards) {
    counts[card.position]++;
  }
  return counts;
},`
    },
    {
      title: '6. tier and printCard: the card layout',
      text: 'Write a small `tier(rating)` method with an `if / else if` chain that returns LEGEND, GOLD, SILVER or BRONZE. Then `printCard(card)` prints the border, the name in capitals with its tier, and the other facts. Notice that `printCard` calls another method of the same object with `this.tier(card.rating)`.',
      code: `printCard(card) {
  console.log("*========================*");
  console.log("  " + card.name.toUpperCase() + "  [" + this.tier(card.rating) + "]");
  console.log("  Team:      " + card.team);
  console.log("  Position:  " + card.position);
  console.log("  Rating:    " + card.rating);
  console.log("*========================*");
}`
    },
    {
      title: '7. Test drive',
      text: 'The bottom of the starter file already calls every method. Run it after each step and compare with the expected output. To print the position counts, loop through the counts object with `for...in` and read each value with `counts[position]`.',
      code: `const counts = collection.countByPosition();
console.log("Cards by position:");
for (const position in counts) {
  console.log("  " + position + ": " + counts[position]);
}`
    }
  ],
  starter: {
    html: '',
    css: '',
    js: `// ===== Football Card Collection =====
// Each card is an object: { name, position, team, rating }
// Positions are: "Goalkeeper", "Defender", "Midfielder", "Forward"

const collection = {
  owner: "Maya",
  cards: [
    { name: "Kofi Blaze", position: "Forward", team: "Seaview Sharks", rating: 88 },
    { name: "Lina Volta", position: "Midfielder", team: "Hilltop Hawks", rating: 84 },
    { name: "Sam Rivers", position: "Goalkeeper", team: "Riverside Rovers", rating: 79 }
  ],

  addCard(name, position, team, rating) {
    // TODO: make a card object from the four parameters
    // TODO: push it into this.cards
    // TODO: print "Added: <name> (<position>, <rating>)"
  },

  findCard(name) {
    // TODO: loop through this.cards
    // TODO: if a card's name matches (ignore capital letters), return that card
    return null; // keep this line AFTER the loop: it means "not found"
  },

  bestCard() {
    // TODO: start with the first card, then swap in any card with a higher rating
    return this.cards[0];
  },

  countByPosition() {
    const counts = { Goalkeeper: 0, Defender: 0, Midfielder: 0, Forward: 0 };
    // TODO: loop through this.cards and add 1 to counts[card.position]
    return counts;
  },

  tier(rating) {
    // TODO: 90 or more -> "LEGEND", 85 or more -> "GOLD", 80 or more -> "SILVER"
    return "BRONZE";
  },

  printCard(card) {
    // TODO: print the card layout (border, NAME [TIER], team, position, rating, border)
  }
};

// ----- Test drive: this part is already written for you -----
console.log("=== " + collection.owner + "'s Football Cards ===");
collection.addCard("Mei Tanaka", "Defender", "Thunder Valley", 82);
collection.addCard("Tariq Stone", "Forward", "Riverside Rovers", 91);
collection.addCard("Priya Kapoor", "Midfielder", "Seaview Sharks", 86);
console.log("Cards in collection: " + collection.cards.length);
console.log("");

console.log("Searching for: lina volta");
const found = collection.findCard("lina volta");
if (found === null) {
  console.log("No card found.");
} else {
  collection.printCard(found);
}

console.log("Searching for: Zara Swift");
const missing = collection.findCard("Zara Swift");
if (missing === null) {
  console.log("No card found.");
} else {
  collection.printCard(missing);
}
console.log("");

const best = collection.bestCard();
console.log("Best card: " + best.name + " (" + best.rating + ")");
collection.printCard(best);
console.log("");

const counts = collection.countByPosition();
console.log("Cards by position:");
for (const position in counts) {
  console.log("  " + position + ": " + counts[position]);
}`
  },
  hints: [
    'Inside any method, `this` is the `collection` object. So the cards array is `this.cards` — plain `cards` will not work.',
    'In `addCard`, a property value can come straight from a parameter: `{ name: name, position: position, … }`.',
    'In `findCard`, compare `card.name.toLowerCase()` with `name.toLowerCase()` so "lina volta" matches "Lina Volta".',
    'Put `return null;` **after** the loop in `findCard`. If it is in an `else` inside the loop, only the first card is ever checked.',
    'In `countByPosition`, the key comes from the card, so use brackets: `counts[card.position]++`. `counts.position` would look for a key called "position".',
    'A method can call another method of the same object with `this`: `this.tier(card.rating)`.'
  ],
  solution: {
    html: '',
    css: '',
    js: `// ===== Football Card Collection =====
// Each card is an object: { name, position, team, rating }
// Positions are: "Goalkeeper", "Defender", "Midfielder", "Forward"

const collection = {
  owner: "Maya",
  cards: [
    { name: "Kofi Blaze", position: "Forward", team: "Seaview Sharks", rating: 88 },
    { name: "Lina Volta", position: "Midfielder", team: "Hilltop Hawks", rating: 84 },
    { name: "Sam Rivers", position: "Goalkeeper", team: "Riverside Rovers", rating: 79 }
  ],

  // Add a new card object to the collection
  addCard(name, position, team, rating) {
    const card = { name: name, position: position, team: team, rating: rating };
    this.cards.push(card);
    console.log("Added: " + name + " (" + position + ", " + rating + ")");
  },

  // Find a card by name (capital letters do not matter)
  findCard(name) {
    for (const card of this.cards) {
      if (card.name.toLowerCase() === name.toLowerCase()) {
        return card;
      }
    }
    return null;
  },

  // Find the card with the highest rating
  bestCard() {
    let best = this.cards[0];
    for (const card of this.cards) {
      if (card.rating > best.rating) {
        best = card;
      }
    }
    return best;
  },

  // Count how many cards there are for each position
  countByPosition() {
    const counts = { Goalkeeper: 0, Defender: 0, Midfielder: 0, Forward: 0 };
    for (const card of this.cards) {
      counts[card.position]++;
    }
    return counts;
  },

  // Turn a rating into a tier label
  tier(rating) {
    if (rating >= 90) {
      return "LEGEND";
    } else if (rating >= 85) {
      return "GOLD";
    } else if (rating >= 80) {
      return "SILVER";
    }
    return "BRONZE";
  },

  // Print one card in a neat layout
  printCard(card) {
    console.log("*========================*");
    console.log("  " + card.name.toUpperCase() + "  [" + this.tier(card.rating) + "]");
    console.log("  Team:      " + card.team);
    console.log("  Position:  " + card.position);
    console.log("  Rating:    " + card.rating);
    console.log("*========================*");
  }
};

// ----- Test drive -----
console.log("=== " + collection.owner + "'s Football Cards ===");
collection.addCard("Mei Tanaka", "Defender", "Thunder Valley", 82);
collection.addCard("Tariq Stone", "Forward", "Riverside Rovers", 91);
collection.addCard("Priya Kapoor", "Midfielder", "Seaview Sharks", 86);
console.log("Cards in collection: " + collection.cards.length);
console.log("");

console.log("Searching for: lina volta");
const found = collection.findCard("lina volta");
if (found === null) {
  console.log("No card found.");
} else {
  collection.printCard(found);
}

console.log("Searching for: Zara Swift");
const missing = collection.findCard("Zara Swift");
if (missing === null) {
  console.log("No card found.");
} else {
  collection.printCard(missing);
}
console.log("");

const best = collection.bestCard();
console.log("Best card: " + best.name + " (" + best.rating + ")");
collection.printCard(best);
console.log("");

const counts = collection.countByPosition();
console.log("Cards by position:");
for (const position in counts) {
  console.log("  " + position + ": " + counts[position]);
}`,
    output: `=== Maya's Football Cards ===
Added: Mei Tanaka (Defender, 82)
Added: Tariq Stone (Forward, 91)
Added: Priya Kapoor (Midfielder, 86)
Cards in collection: 6

Searching for: lina volta
*========================*
  LINA VOLTA  [SILVER]
  Team:      Hilltop Hawks
  Position:  Midfielder
  Rating:    84
*========================*
Searching for: Zara Swift
No card found.

Best card: Tariq Stone (91)
*========================*
  TARIQ STONE  [LEGEND]
  Team:      Riverside Rovers
  Position:  Forward
  Rating:    91
*========================*

Cards by position:
  Goalkeeper: 1
  Defender: 1
  Midfielder: 2
  Forward: 2`
  },
  explanation: [
    {
      title: 'One object holds everything',
      text: 'The whole program is built around **one** `collection` object. Its properties are facts (`owner`, and `cards`, an **array of card objects**), and its methods are the actions (`addCard`, `findCard`, `bestCard`, `countByPosition`, `tier`, `printCard`). Keeping the data and the actions together like this makes the program tidy: everything about the collection lives in one place.',
      code: `collection.cards[0].name   // "Kofi Blaze" — object → array → object → string`
    },
    {
      title: '`this` ties it all together',
      text: 'Every method uses `this` to mean "the collection I belong to". `this.cards` is the collection\'s own array, so `addCard` pushes into it and `findCard`, `bestCard` and `countByPosition` loop over it. `printCard` even calls a fellow method with `this.tier(card.rating)`. Because the methods never hard-code the variable name, you could make a second collection for a friend and the same methods would work on it.',
      code: `this.cards.push(card);                 // inside addCard
"[" + this.tier(card.rating) + "]"     // inside printCard`
    },
    {
      title: 'Searching safely',
      text: '`findCard` checks the cards one by one. `toLowerCase()` turns both names into lower case before comparing, so "lina volta" matches "Lina Volta". As soon as a card matches, `return card` hands back the **whole card object** and ends the method. `return null` sits **after** the loop, so it only happens once every card has been checked. The calling code then checks `if (found === null)` before trying to print.'
    },
    {
      title: 'Best so far',
      text: '`bestCard` keeps one variable, `best`, holding the best card found so far. It starts as the first card and is replaced whenever a card with a **higher** rating comes along. At the end of the loop it must be the best of all. Because `>` is used (not `>=`), if two cards tie, the one found first stays the best.'
    },
    {
      title: 'Counting with an object',
      text: '`countByPosition` uses an object as a **scoreboard**: the keys are positions, and the values are counts starting at 0. For each card, `counts[card.position]++` adds 1 to that card\'s position. Brackets are essential because the key comes from the card. The test drive then uses `for...in` to print each key and value of the scoreboard.',
      code: `counts[card.position]++;   // e.g. counts["Forward"]++`
    },
    {
      title: 'Printing a card',
      text: '`printCard` builds each line with `+`. The name is shouted in capitals with `toUpperCase()`, and the tier label comes from `tier`, an `if / else if` chain that checks the **highest** tier first. If we checked `>= 80` first, a 91-rated legend would wrongly be labelled SILVER.'
    }
  ],
  mistakes: [
    {
      title: 'Forgetting this. in a method',
      wrong: `addCard(name, position, team, rating) {
  const card = { name: name, position: position, team: team, rating: rating };
  cards.push(card);
}`,
      right: `addCard(name, position, team, rating) {
  const card = { name: name, position: position, team: team, rating: rating };
  this.cards.push(card);
}`,
      why: '`cards` is a **property** of the collection, not a variable. Plain `cards` gives *ReferenceError: cards is not defined*. Inside a method, reach the object\'s own properties with `this.`.'
    },
    {
      title: 'Returning null too early',
      wrong: `for (const card of this.cards) {
  if (card.name.toLowerCase() === name.toLowerCase()) {
    return card;
  } else {
    return null;
  }
}`,
      right: `for (const card of this.cards) {
  if (card.name.toLowerCase() === name.toLowerCase()) {
    return card;
  }
}
return null;`,
      why: '`return` ends the method immediately. With the `else`, only the **first** card is ever checked, so searching for any other player gives `null`. Return `null` only after the loop.'
    },
    {
      title: 'Using dot notation for the position count',
      wrong: `counts.position++;`,
      right: `counts[card.position]++;`,
      why: '`counts.position` looks for a key literally called "position", which does not exist. `undefined++` gives `NaN`, so the object ends up with a strange extra property `position: NaN`. The key is stored in `card.position`, so use brackets.'
    },
    {
      title: 'Checking tiers in the wrong order',
      wrong: `if (rating >= 80) {
  return "SILVER";
} else if (rating >= 90) {
  return "LEGEND";
}`,
      right: `if (rating >= 90) {
  return "LEGEND";
} else if (rating >= 85) {
  return "GOLD";
} else if (rating >= 80) {
  return "SILVER";
}`,
      why: 'An `else if` chain stops at the **first** true condition. A rating of 91 is also `>= 80`, so it would be labelled SILVER and never reach LEGEND. Check the highest tier first.'
    }
  ],
  teacher: {
    overview: 'This project is the Level 7 finale: one object that **knows** things (an array of card objects) and **does** things (methods using `this`). The core patterns — build-and-push, search-and-return, best-so-far, and an object as a scoreboard — will come back again and again in Levels 8–10. Let them build one method at a time and run the test drive after every step.',
    script: [
      'Unplugged start: hand out 6–8 paper "player cards" (name, position, team, rating). Ask: "What facts does each card have?" Write one card as a JavaScript object together.',
      'Say: "The shoebox is our collection object. It has an owner, and a cards array." Show the starter code and point out the array of objects inside the object.',
      'Step 2: write `addCard` together. Ask: "Where should the new card go?" (Into this.cards.) Stress `this` = the collection. Run the test drive: the count should go from 3 to 6.',
      'Step 3: act out the search with the paper cards — flip one at a time. Ask: "Can I say not found after the first card?" (No!) Then let them write `findCard`. Test with "lina volta" in lower case.',
      'Step 4: play "king of the hill" with ratings: hold the best card so far and swap it when a higher one appears. Then they code `bestCard`.',
      'Step 5: draw a tally chart with four columns for positions. Flip through the cards adding tally marks. Say: "That chart is an object: `counts[card.position]++`."',
      'Step 6: let them design the card layout; they can change the border characters if they like. Discuss why the highest tier must be checked first.',
      'Final run: compare with the expected output. Then pick one extension each — challenger students try `removeCard` with `slice` and `concat`.'
    ],
    questionsToAsk: [
      'Inside `addCard`, what is `this`? (The `collection` object.)',
      'Why do we use `toLowerCase()` in `findCard`? (So the search works whatever capital letters are typed.)',
      'Why is `return null` after the loop and not inside it? (Only after checking every card do we know there is no match.)',
      'Why `counts[card.position]` and not `counts.position`? (The key is stored in `card.position`; dot would look for a key called "position".)',
      'What would `bestCard` return if two cards tied on the top rating? (The first of them, because `>` only swaps for a strictly higher rating.)'
    ],
    watchFor: [
      'Writing `cards` instead of `this.cards` inside methods.',
      'Putting `return null` in an `else` inside the search loop.',
      'Forgetting commas between methods in the collection object.',
      'Using `counts.position++` instead of brackets.',
      'Checking the lowest tier first in `tier`.'
    ],
    explorerTips: 'Build in milestones and celebrate each one: (1) `addCard` works and the count is 6, (2) `printCard` shows a card, (3) `findCard` works. `bestCard` and `countByPosition` can be done together with the teacher, using the paper cards first. Let them choose their own player names and teams to make it personal.',
    challengerTips: 'After the main build, ask for `removeCard(name)` using a loop to find the index and `slice` + `concat` to rebuild the array, an `averageRating()` method, and a version of `countByPosition` that does not pre-fill the positions (using `in`). Ask them to make a second collection object for a friend and a `trade` function that moves a card from one collection to the other.'
  },
  explorer: {
    note: 'Explorer milestone: get `addCard`, `printCard` and `findCard` working first — that is already a real, useful program. For `tier`, start with just two labels (GOLD for 85+, otherwise SILVER) and add the others once it works. Do `bestCard` and `countByPosition` together with your teacher, using paper cards to act out each loop before typing it.'
  },
  challenger: {
    note: 'Stretch: add a `removeCard(name)` method — loop to find the card\'s index, then rebuild the array with `this.cards = this.cards.slice(0, i).concat(this.cards.slice(i + 1));`. Add `averageRating()` (rounded with `Math.round`), and `cardsFromTeam(team)` that returns a **new array** of matching cards. Finally, rewrite `countByPosition` so it starts with an empty object `{}` and uses `in` to create each position the first time it appears.'
  },
  extensions: [
    'Add an `averageRating()` method that returns the average rating of all cards, rounded with `Math.round`.',
    'Add `cardsFromTeam(team)` that returns a new array of every card from that team, then print how many there are.',
    'Add `upgradeCard(name, points)` that finds a card and adds points to its rating — but never above 99.',
    'Give every card a `shiny` property (`true` or `false`) and make `printCard` add a ✨ to the name line for shiny cards.',
    'Add `removeCard(name)` that takes a card out of the collection (use `slice` and `concat`) and prints which card was removed, or "No card found."',
    'Make a second collection for a friend, and write a `trade(from, to, name)` function that moves a card from one collection to the other.'
  ],
  quiz: [
    {
      q: 'Inside the `addCard` method, what does `this.cards` refer to?',
      options: ['A new empty array', 'The cards array inside the collection object', 'The card that was just made', 'Nothing — it causes an error'],
      answer: 1,
      hint: '`this` is the object the method was called on.',
      explain: 'We call `collection.addCard(…)`, so `this` is `collection`, and `this.cards` is its array of card objects.'
    },
    {
      q: 'Why does `findCard` use `toLowerCase()` on both names?',
      options: ['To make the names shorter', 'To sort the cards', 'So "lina volta" still matches "Lina Volta"', 'Because objects only store lower-case text'],
      answer: 2,
      hint: 'Think about what someone might type when searching.',
      explain: 'Comparing both names in lower case means the capital letters do not matter, so the search is friendlier.'
    },
    {
      q: 'What does `countByPosition()` return if the collection has two Forwards and one Goalkeeper only?',
      options: ['{ Goalkeeper: 1, Defender: 0, Midfielder: 0, Forward: 2 }', '{ Forward: 2, Goalkeeper: 1 }', '3', '[1, 0, 0, 2]'],
      answer: 0,
      hint: 'The counts object starts with all four positions set to 0.',
      explain: 'The scoreboard object starts with all four keys at 0 in a fixed order, and only the counts for Goalkeeper and Forward go up.'
    },
    {
      q: 'In `bestCard`, why does `best` start as `this.cards[0]`?',
      options: ['Because the first card is always the best', 'Because arrays cannot be looped', 'To make the loop run faster', 'So there is a card to compare against; it gets replaced if a better one appears'],
      answer: 3,
      hint: 'You need something to compare the first comparison with.',
      explain: 'It is a "best so far" starting point. Any card with a higher rating replaces it during the loop.'
    },
    {
      q: 'What does `collection.findCard("Nobody")` return?',
      options: ['undefined', 'An error', 'null', 'The first card'],
      answer: 2,
      hint: 'Look at the line after the loop.',
      explain: 'No card matches, so the loop finishes and the method reaches `return null;`.'
    }
  ],
  flashcards: [
    { front: 'How do you add a card object to the collection inside a method?', back: '`this.cards.push(card);`' },
    { front: 'Where does `return null` go in a search method?', back: 'After the loop — only once every card has been checked.' },
    { front: 'How do you count by a key stored in a variable?', back: 'Use bracket notation: `counts[card.position]++`.' }
  ],
  summary: [
    'One `collection` object holds the data (an array of card objects) and the actions (methods).',
    'Methods use `this` to reach their own object: `this.cards`, `this.tier(…)`.',
    'Search: loop, return the match straight away, return `null` after the loop.',
    'Best so far: start with the first item and replace it when something beats it.',
    'An object makes a great scoreboard: `counts[card.position]++`, printed with `for...in`.'
  ],
  consoleOnly: true
});
