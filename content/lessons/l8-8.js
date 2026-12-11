JSA.lesson({
  id: 'l8-8',
  title: 'Removing Elements',
  objectives: [
    'Remove an element from the page with `element.remove()`.',
    'Find and remove particular children, such as the first, the last or every element with a class.',
    'Clear a whole list with `innerHTML = ""` or with a loop.',
    'Avoid the "Cannot read properties of null (reading \'remove\')" error by checking before removing.'
  ],
  explanation: [
    'Real pages take things away as well as adding them: a finished task disappears, a pop-up closes, a guest who cannot come is crossed off. In this lesson you will learn to **remove** elements from the page.',
    'The simplest way is **`element.remove()`**. First grab the element (with `getElementById` or `querySelector`), then tell it to remove itself: `banner.remove();`. It vanishes from the page straight away. Do not forget the brackets — `remove` is a method, so it needs `()` to run.',
    'When an element is removed, **everything inside it goes too**. Remove a `<div>` card and its heading, text and buttons all disappear with it — like lifting a box off a shelf with everything packed inside.',
    'To remove a **particular child**, find it first. Useful ways to point at children:\n- `list.firstElementChild` — the first child element.\n- `list.lastElementChild` — the last child element.\n- `list.querySelector(".cancelled")` — the first child matching a selector.\n- `document.querySelectorAll(".cancelled")` + `forEach` — **every** match, removed one by one.',
    'To **clear** a whole list in one go, set its `innerHTML` to an empty string: `list.innerHTML = "";`. Everything inside is wiped, but the list itself stays, ready for new items. (This is a safe use of `innerHTML`, because an empty string contains no user text.) You can also clear with a loop: keep removing the first child while there is one.',
    'If you try to remove something that is not there — for example because of a typo in an id — the variable is `null`, and `null.remove()` gives the error *"Cannot read properties of null (reading \'remove\')"*. If the element might be missing, check with `if (element !== null)` before removing it.',
    'A removed element is not destroyed straight away: if a variable still points at it, you are still "holding" it and could add it back with `appendChild`. And soon you will connect `remove()` to clicks — in Lesson 8.9 you will let people remove the very item they click on.'
  ],
  keyTerms: [
    { term: 'remove()', meaning: 'A method that takes an element (and everything inside it) off the page: `element.remove();`.' },
    { term: 'firstElementChild / lastElementChild', meaning: 'Properties that give the first or last child element of a parent.' },
    { term: 'clear', meaning: 'Remove everything inside an element but keep the element itself, e.g. `list.innerHTML = "";`.' },
    { term: 'removeChild()', meaning: 'The older way of removing: the parent removes one of its children, `parent.removeChild(child);`.' }
  ],
  realLife: {
    emoji: '📌',
    title: 'The class noticeboard',
    text: 'On a noticeboard, you can **unpin one note** ("Swimming cancelled") — that is `note.remove()`. You can unpin a whole **folder** that has lots of notes clipped inside, and every note goes with it — removing a parent removes its children. You can **clear** the "Lost property" section so it is empty but still there for new notes — that is `section.innerHTML = ""`. And the note you unpinned is still in your hand: you could pin it back up later.'
  },
  visual: [
    {
      type: 'table',
      caption: 'Ways to remove things',
      headers: ['Goal', 'Code'],
      rows: [
        ['Remove one element you have grabbed', '`banner.remove();`'],
        ['Remove the first / last child', '`list.firstElementChild.remove();` / `list.lastElementChild.remove();`'],
        ['Remove every element matching a selector', '`document.querySelectorAll(".done").forEach(function (el) { el.remove(); });`'],
        ['Clear everything inside a list', '`list.innerHTML = "";`'],
        ['Remove only if it exists', '`if (popup !== null) { popup.remove(); }`']
      ]
    },
    {
      type: 'tree',
      caption: 'Removing the `ul` would remove all three `li` children with it. Removing one `li` leaves its siblings alone.',
      root: {
        label: 'div.party',
        children: [
          { label: 'h2  "Maya\'s Birthday Party"', children: [] },
          {
            label: 'ul#guests',
            children: [
              { label: 'li  "Leo"', children: [] },
              { label: 'li.cancelled  "Zara (can\'t come)"', children: [] },
              { label: 'li  "Amir"', children: [] }
            ]
          }
        ]
      }
    }
  ],
  syntax: {
    code: 'element.remove();                          // remove one element (and its insides)\nlist.lastElementChild.remove();            // remove the last child\n\nlist.innerHTML = "";                       // clear everything inside\n\ndocument.querySelectorAll(".done").forEach(function (el) {\n  el.remove();                             // remove every match\n});',
    notes: [
      '`remove` is a method — always write the brackets: `remove()`.',
      'Removing an element removes **everything inside it** too.',
      'A NodeList has no `remove()` method — loop with `forEach` and remove each element.',
      '`list.innerHTML = "";` empties a list but keeps the list itself.'
    ]
  },
  example: {
    title: 'Updating a party guest list',
    html: `<div class="party">
  <h2>🎂 Maya's Birthday Party</h2>
  <ul id="guests">
    <li class="guest">Leo</li>
    <li class="guest cancelled">Zara (can't come)</li>
    <li class="guest">Amir</li>
    <li class="guest cancelled">Noah (can't come)</li>
    <li class="guest">Priya</li>
  </ul>
  <p id="banner">⚠️ Some guests have cancelled!</p>
  <p id="total"></p>
</div>`,
    css: `body { font-family: sans-serif; background: #fff0f6; padding: 16px; }
.party { background: white; border-radius: 16px; padding: 16px; width: 280px; }
.cancelled { color: #999999; text-decoration: line-through; }
#banner { background: #ffe066; padding: 6px; border-radius: 8px; }`,
    code: `const guests = document.getElementById("guests");
const banner = document.getElementById("banner");
const total = document.getElementById("total");

// 1. Remove one element
banner.remove();

// 2. Remove every cancelled guest
const cancelled = document.querySelectorAll(".cancelled");
cancelled.forEach(function (guest) {
  guest.remove();
});

// 3. Priya just phoned in sick: remove the last guest
guests.lastElementChild.remove();

total.textContent = "Guests coming: " + guests.children.length;

console.log(guests.children.length);
console.log(guests.firstElementChild.textContent);
console.log(document.getElementById("banner"));`,
    output: `On the page, the yellow warning banner disappears, Zara and Noah (the crossed-out guests) vanish, Priya is removed from the end, and the last line says "Guests coming: 2". Only Leo and Amir are left. The console shows:
2
Leo
null`,
    dom: true
  },
  lineByLine: [
    { code: 'banner.remove();', explain: 'The banner removes itself from the page. Notice the brackets — they make the method run.' },
    { code: 'const cancelled = document.querySelectorAll(".cancelled");', explain: 'Collect **every** guest with the class `cancelled` — Zara and Noah.' },
    { code: 'guest.remove();', explain: 'Inside `forEach`, each cancelled guest is removed one at a time. (A NodeList has no `remove()` of its own, so we loop.)' },
    { code: 'guests.lastElementChild.remove();', explain: 'After the removals, the list is Leo, Amir, Priya. The last child element is Priya, so she is removed.' },
    { code: 'total.textContent = "Guests coming: " + guests.children.length;', explain: 'Count what is left — 2 — and show it. Always update counters after removing things.' },
    { code: 'console.log(document.getElementById("banner"));', explain: 'The banner is no longer on the page, so searching for it returns `null`.' }
  ],
  mistakes: [
    {
      title: 'Removing something that is not there',
      wrong: `// HTML: <div id="popup">Win a prize!</div>
document.getElementById("pop-up").remove();`,
      right: `// HTML: <div id="popup">Win a prize!</div>
const popup = document.getElementById("popup");
if (popup !== null) {
  popup.remove();
}`,
      why: 'The id `pop-up` does not match `popup`, so `getElementById` returns `null`, and `null.remove()` crashes with *"Cannot read properties of null (reading \'remove\')"*. Fix the id — and if the element might genuinely be missing, check for `null` first.'
    },
    {
      title: 'Forgetting the brackets',
      wrong: `banner.remove;`,
      right: `banner.remove();`,
      why: 'Without `()`, you only *mention* the method — you never run it. There is no error, but nothing happens. Methods need brackets to do their job.'
    },
    {
      title: 'Calling remove() on a NodeList',
      wrong: `document.querySelectorAll(".popped").remove();`,
      right: `document.querySelectorAll(".popped").forEach(function (balloon) {
  balloon.remove();
});`,
      why: 'A NodeList is a list, not an element, and it has no `remove` method — you get *"remove is not a function"*. Visit each element with `forEach` and remove them one by one.'
    },
    {
      title: 'Clearing the wrong element',
      wrong: `// Wanted to clear only the guest list...
party.innerHTML = "";   // the heading is gone too!`,
      right: `guests.innerHTML = "";  // only the list items are cleared`,
      why: '`innerHTML = ""` wipes **everything** inside the element you choose. Clear the smallest element that holds the things you want gone — here, the `<ul>`, not the whole party card.'
    }
  ],
  teacher: {
    overview: 'Removing is the mirror image of Lesson 8.7. The key points: grab, then `remove()`; removing a parent removes its children; use `forEach` for many elements; `innerHTML = ""` clears a container. Make sure they always update any counters after removing, and know how to avoid `null.remove()` crashes.',
    script: [
      'Pin five sticky notes on a board (or a sheet), with two marked "cancelled". Ask a student to remove "the banner", then "every cancelled note", then "the last note". Narrate each as a line of code.',
      'Say: "First you grab it, then you tell it to remove itself." Write `banner.remove();` and underline the brackets.',
      'Open the example. Before running, ask them to predict which guests will be left. Run it and check.',
      'Show the NodeList mistake: `document.querySelectorAll(".cancelled").remove();`. Read the error together and fix it with `forEach`.',
      'Show `guests.innerHTML = "";` to clear the list, then try `document.querySelector(".party").innerHTML = "";` and see the heading vanish too. Ask which one they wanted.',
      'Break the id on purpose (`"baner"`) and read the null error. Add an `if (banner !== null)` check together.',
      'Let them write code that removes the first guest instead of the last, then add a new guest back with `createElement` (revision of 8.7).',
      'Practice and quiz. Ask: "What happens to the `li` items if you remove the `ul`?" (They go too.)'
    ],
    questionsToAsk: [
      'How do you remove an element you have stored in `card`? (`card.remove();`)',
      'What happens to the children when you remove a parent? (They are removed too.)',
      'How do you remove every element with the class `done`? (`querySelectorAll(".done")` and `forEach`, calling `remove()` on each.)',
      'What is the quickest way to empty a list but keep it? (`list.innerHTML = "";`)'
    ],
    watchFor: [
      'Forgetting the brackets on `remove()`.',
      'Calling `remove()` on a NodeList.',
      'Forgetting to update counters or messages after removing.',
      'Clearing a parent that is too big and losing headings or buttons.'
    ],
    explorerTips: 'Remove one element at a time with `getElementById` + `remove()` until it feels easy. Use physical sticky notes for every new idea. Leave the "remove all with forEach" pattern until they are confident.',
    challengerTips: 'Discuss why removing items while looping over `children` with a `for` loop skips items (the collection is "live" and shrinks). The challenge uses a `while` loop to trim a leaderboard and a return value to report how many were removed.'
  },
  explorer: {
    analogy: 'Imagine your **fridge door** covered in magnets:\n- `magnet.remove()` — pull one magnet off.\n- Pull off a magnet that is holding a drawing, and the drawing comes off too (children go with their parent).\n- `fridge.innerHTML = ""` — clear the whole door in one big sweep, but the fridge is still there.\n- Trying to pull off a magnet that is not there? Your hand grabs **nothing** (`null`), and you cannot pull "nothing" — that is the error!'
  },
  challenger: {
    deeper: '**The older way:** before `remove()` existed, you had to ask the **parent** to do it: `list.removeChild(item);`. You will still see this in older code.\n\n**Live vs static lists:** `querySelectorAll` gives a *static* NodeList — a snapshot that does not change, so removing elements inside its `forEach` is safe. But `element.children` is *live*: it shrinks the moment you remove something. Looping over `children` with a `for` loop while removing makes you **skip** every other item! Use `querySelectorAll`, or a `while` loop that keeps removing the first child.\n\n**Sneak peek — removing the clicked item:** in the next lesson you will write things like `button.addEventListener("click", function () { item.remove(); });` so each item can be removed by clicking its own button.\n\nTry this on the guest list page from the example:',
    code: `const guests = document.getElementById("guests");
const live = guests.children;
console.log(live.length);

guests.firstElementChild.remove();
console.log(live.length);

while (guests.firstElementChild !== null) {
  guests.firstElementChild.remove();
}
console.log(live.length);`,
    output: `5
4
0`
  },
  practice: [
    {
      id: 'p1', type: 'mcq',
      q: 'The variable `popup` holds an element. Which line removes it from the page?',
      options: ['`popup.delete();`', '`remove(popup);`', '`popup.remove;`', '`popup.remove();`'],
      answer: 3,
      hints: ['It is a method of the element itself.', 'Methods need brackets to run.'],
      solution: '`popup.remove();` — the element removes itself. Without the brackets, the method would never run.'
    },
    {
      id: 'p2', type: 'tf',
      q: 'True or false: when you remove a `<div>`, everything inside it is removed from the page too.',
      answer: true,
      hints: ['Think about lifting a box off a shelf with things packed inside.'],
      solution: '**True.** Removing an element removes all of its children (and their children) with it.'
    },
    {
      id: 'p3', type: 'predict', dom: true,
      q: 'The page has:\n`<ul id="queue"><li>Ella</li><li>Sam</li><li>Mei</li><li>Tariq</li></ul>`\n\nWhat does this print?',
      html: `<ul id="queue"><li>Ella</li><li>Sam</li><li>Mei</li><li>Tariq</li></ul>`,
      code: `const queue = document.getElementById("queue");
queue.firstElementChild.remove();
queue.lastElementChild.remove();
console.log(queue.children.length);
console.log(queue.firstElementChild.textContent);`,
      answer: '2\nSam',
      hints: ['Who is first and who is last to begin with?', 'After Ella leaves, who is at the front?'],
      solution: 'Ella (first) and Tariq (last) are removed, leaving Sam and Mei: **2** children. The first child is now **Sam**.'
    },
    {
      id: 'p4', type: 'fill', dom: true,
      q: 'Fill in the blank to clear everything inside the list in one line.',
      html: `<ul id="list"><li>🧦 Socks</li><li>🧢 Cap</li><li>🧤 Gloves</li></ul>`,
      code: `const list = document.getElementById("list");
list.___ = "";
console.log(list.children.length);`,
      blanks: [['innerHTML', 'textContent']],
      output: '0',
      hints: ['Which property holds all the HTML inside an element?'],
      solution: '`list.innerHTML = "";` replaces everything inside the list with nothing, so it has **0** children. (Setting `textContent` to `""` also works.)'
    },
    {
      id: 'p5', type: 'error', dom: true,
      q: 'Kofi wants to remove all the popped balloons, but he gets *"remove is not a function"*. What is wrong?',
      html: `<p class="balloon">🎈</p>
<p class="balloon popped">💥</p>
<p class="balloon popped">💥</p>`,
      code: `document.querySelectorAll(".popped").remove();`,
      options: [
        '`.popped` should be `#popped`.',
        'Balloons cannot be removed.',
        '`querySelectorAll` gives a NodeList, which has no `remove()` — he must loop and remove each element.',
        'He should use `getElementById` instead.'
      ],
      answer: 2,
      solutionCode: `document.querySelectorAll(".popped").forEach(function (balloon) {
  balloon.remove();
});
console.log(document.querySelectorAll(".balloon").length);`,
      output: '1',
      hints: ['What kind of thing does `querySelectorAll` return?', 'How do you do something to every item in a list?'],
      solution: 'A NodeList is a list, and lists do not have a `remove` method. Loop with `forEach` and call `remove()` on each balloon. Afterwards only **1** balloon is left.'
    },
    {
      id: 'p6', type: 'code', dom: true,
      q: 'Remove every element with the class `popped` from the page. Leave the other balloons alone.',
      html: `<div id="sky">
  <span class="balloon">🎈 Red</span>
  <span class="balloon popped">💥</span>
  <span class="balloon">🎈 Blue</span>
  <span class="balloon popped">💥</span>
  <span class="balloon">🎈 Green</span>
</div>`,
      starter: '// Find every .popped element and remove each one\n',
      solutionCode: `const popped = document.querySelectorAll(".popped");
popped.forEach(function (balloon) {
  balloon.remove();
});`,
      check: {
        tests: 'console.log(document.querySelectorAll(".balloon").length);\ndocument.querySelectorAll(".balloon").forEach(function (b) { console.log(b.textContent); });',
        output: '3\n🎈 Red\n🎈 Blue\n🎈 Green'
      },
      hints: ['`document.querySelectorAll(".popped")` finds them all.', 'Use `forEach` and call `.remove()` on each one.'],
      solution: 'Collect the popped balloons with `querySelectorAll`, then remove each with `forEach`. The three whole balloons stay.'
    },
    {
      id: 'p7', type: 'code', dom: true,
      q: 'Write a function `clearList()` that empties the `<ul>` with id `chores` and changes the `status` paragraph to `All done! 🎉`.\n\nWrite the function only — the checker will call it.',
      html: `<h2>🧹 Chores</h2>
<ul id="chores">
  <li>Feed the cat</li>
  <li>Make the bed</li>
  <li>Water the plants</li>
</ul>
<p id="status">3 chores left</p>`,
      starter: 'function clearList() {\n  // Empty the chores list\n\n  // Update the status message\n\n}\n',
      solutionCode: `function clearList() {
  document.getElementById("chores").innerHTML = "";
  document.getElementById("status").textContent = "All done! 🎉";
}`,
      check: {
        tests: 'clearList();\nconsole.log(document.getElementById("chores").children.length);\nconsole.log(document.getElementById("status").textContent);\nconsole.log(document.getElementById("chores") !== null);',
        output: '0\nAll done! 🎉\ntrue'
      },
      hints: ['Set the list\'s `innerHTML` to an empty string.', 'Then set the status paragraph\'s `textContent`.'],
      solution: '`innerHTML = ""` empties the list but keeps the `<ul>` itself on the page (the checker confirms it still exists). Then the status message is updated.'
    },
    {
      id: 'p8', type: 'mcq', track: 'explorer',
      q: 'A `<div>` contains a heading and two paragraphs. What happens to them if you remove the `<div>`?',
      options: ['They stay on the page', 'Only the heading stays', 'They are removed too', 'They move to the top of the page'],
      answer: 2,
      hints: ['Children go wherever their parent goes.'],
      solution: 'Removing an element removes everything inside it, so the heading and paragraphs disappear too.'
    },
    {
      id: 'p9', type: 'code', track: 'explorer', dom: true,
      q: 'An annoying advert has the id `ad`. Remove it from the page!',
      html: `<p>Today's top story: penguins learn to skateboard 🐧</p>
<div id="ad">📢 BUY 100 RUBBER DUCKS NOW!!!</div>
<p>In other news: the school bake sale raised 200 coins.</p>`,
      starter: '// Grab the advert and remove it\n',
      solutionCode: `const ad = document.getElementById("ad");
ad.remove();`,
      check: {
        tests: 'console.log(document.getElementById("ad"));\nconsole.log(document.querySelectorAll("p").length);',
        output: 'null\n2'
      },
      hints: ['Grab it with `getElementById("ad")`.', 'Then call `.remove()` on it — with brackets!'],
      solution: 'Grab the advert and call `ad.remove();`. Afterwards, searching for it gives `null`, and both news paragraphs are still there.'
    },
    {
      id: 'p10', type: 'code', track: 'challenger', dom: true,
      q: '**Lunch queue.** Write a function `leaveQueue(name)` that:\n1. removes the pupil (class `pupil`) whose text is exactly `name`,\n2. if nobody has that name, prints `Not in the queue: ` followed by the name,\n3. updates `#count` to say `In queue: ` plus how many pupils are left.\n\nWrite the function only — the checker will call it.',
      html: `<ul id="queue">
  <li class="pupil">Leo</li>
  <li class="pupil">Amir</li>
  <li class="pupil">Priya</li>
</ul>
<p id="count">In queue: 3</p>`,
      starter: 'function leaveQueue(name) {\n  let found = false;\n\n  // Loop through the pupils; remove the one whose textContent matches\n\n  // If not found, print a message\n\n  // Update the count\n}\n',
      solutionCode: `function leaveQueue(name) {
  let found = false;

  document.querySelectorAll(".pupil").forEach(function (pupil) {
    if (pupil.textContent === name) {
      pupil.remove();
      found = true;
    }
  });

  if (!found) {
    console.log("Not in the queue: " + name);
  }

  document.getElementById("count").textContent = "In queue: " + document.querySelectorAll(".pupil").length;
}`,
      check: {
        tests: 'leaveQueue("Amir");\nleaveQueue("Bob");\nconsole.log(document.getElementById("count").textContent);\ndocument.querySelectorAll(".pupil").forEach(function (p) { console.log(p.textContent); });',
        output: 'Not in the queue: Bob\nIn queue: 2\nLeo\nPriya'
      },
      hints: ['Loop over `document.querySelectorAll(".pupil")` and compare each `textContent` with `name`.', 'Set `found = true` when you remove someone. After the loop, `if (!found)` print the message.', 'Count the pupils again **after** removing, and put the number in `#count`.'],
      solution: 'The loop checks every pupil and removes the one whose text matches, setting `found` to `true`. For "Bob" nobody matches, so the message is printed. Counting again afterwards keeps the display honest: **In queue: 2** (Leo and Priya).'
    },
    {
      id: 'p11', type: 'predict', track: 'challenger', dom: true,
      q: 'The page has `<p id="star">⭐ Gold star</p><div id="box"></div>`. What does this print?',
      html: `<p id="star">⭐ Gold star</p><div id="box"></div>`,
      code: `const star = document.getElementById("star");
star.remove();
console.log(document.getElementById("star"));
console.log(star.textContent);

document.getElementById("box").appendChild(star);
console.log(document.getElementById("star").textContent);`,
      answer: 'null\n⭐ Gold star\n⭐ Gold star',
      hints: ['After `remove()`, can the page find the star?', 'Does the `star` variable still hold the element?'],
      solution: 'After removing, the page cannot find it: **null**. But the variable `star` still holds the element, so its text is still **⭐ Gold star**. Appending it to the box puts it back on the page, so the last search finds it again.'
    }
  ],
  challenge: {
    id: 'challenge', type: 'code', dom: true,
    q: '**Top of the leaderboard.** Write a function `keepTop(n)` that removes players from the **end** of the `#board` list until only `n` are left, and **returns** how many players it removed. If the list already has `n` or fewer players, it should remove nobody and return `0`.\n\nWrite the function only — the checker will call it.',
    html: `<h2>🏆 Leaderboard</h2>
<ol id="board">
  <li>Lina - 980</li>
  <li>Kofi - 870</li>
  <li>Ella - 860</li>
  <li>Sam - 720</li>
  <li>Mei - 650</li>
</ol>`,
    starter: 'function keepTop(n) {\n  const board = document.getElementById("board");\n  let removed = 0;\n\n  // While there are more than n children, remove the last one and count it\n\n  return removed;\n}\n',
    solutionCode: `function keepTop(n) {
  const board = document.getElementById("board");
  let removed = 0;

  while (board.children.length > n) {
    board.lastElementChild.remove();
    removed = removed + 1;
  }

  return removed;
}`,
    check: {
      tests: 'console.log(keepTop(3));\ndocument.querySelectorAll("#board li").forEach(function (li) { console.log(li.textContent); });\nconsole.log(keepTop(5));',
      output: '2\nLina - 980\nKofi - 870\nElla - 860\n0'
    },
    hints: [
      'A `while` loop is perfect: keep going while `board.children.length > n`.',
      'Inside the loop, remove `board.lastElementChild` and add 1 to `removed`.',
      'Because `children` updates itself after each removal, the loop stops at exactly the right moment.'
    ],
    solution: 'The `while` loop keeps removing the last player as long as there are more than `n`. With 5 players and `n = 3`, it runs twice and returns **2**, leaving Lina, Kofi and Ella. Calling `keepTop(5)` when only 3 are left means the loop never runs, so it returns **0**.'
  },
  quiz: [
    {
      q: 'Which line removes the element stored in `note`?',
      options: ['`note.remove();`', '`remove.note();`', '`note = null;`', '`note.textContent.remove();`'],
      answer: 0,
      hint: 'Grab it, then tell it to remove itself.',
      explain: '`note.remove();` removes the element from the page. Setting the variable to `null` does not touch the page.'
    },
    {
      q: 'What is the quickest way to empty `<ul id="list">` but keep the list itself?',
      options: ['`list.remove();`', '`list.innerHTML = "";`', '`list = "";`', '`list.children = 0;`'],
      answer: 1,
      hint: 'Replace everything **inside** with nothing.',
      explain: 'Setting `innerHTML` to an empty string wipes the contents but leaves the `<ul>` on the page. `list.remove()` would remove the whole list.'
    },
    {
      q: 'There is no element with id `nope`. What happens when this runs?',
      code: 'document.getElementById("nope").remove();',
      options: ['Nothing at all', 'The whole page is removed', 'The last element is removed instead', 'An error: Cannot read properties of null (reading \'remove\')'],
      answer: 3,
      hint: 'What does `getElementById` return when nothing matches?',
      explain: 'It returns `null`, and you cannot call `remove()` on `null`, so you get an error.'
    },
    {
      q: 'After `banner.remove();`, what does the variable `banner` hold?',
      options: ['`null`', '`undefined`', 'Still the element — it is just not on the page any more', 'An error message'],
      answer: 2,
      hint: 'You unpinned the note, but you are still holding it.',
      explain: 'The variable still points at the element. It is off the page, but you could add it back with `appendChild`.'
    },
    {
      q: 'The page has 6 elements with class `tile`, and 2 of them also have class `broken`. What does this print?',
      code: 'document.querySelectorAll(".broken").forEach(function (tile) {\n  tile.remove();\n});\nconsole.log(document.querySelectorAll(".tile").length);',
      options: ['6', '4', '2', '0'],
      answer: 1,
      hint: 'The broken tiles are also tiles.',
      explain: 'The 2 broken tiles are removed, leaving 6 − 2 = 4 tiles.'
    }
  ],
  flashcards: [
    { front: 'How do you remove an element?', back: 'Grab it, then call `element.remove();` (with brackets).' },
    { front: 'What happens to children when the parent is removed?', back: 'They are removed too.' },
    { front: 'How do you clear a list but keep it?', back: '`list.innerHTML = "";`' },
    { front: 'How do you remove every element with a class?', back: '`document.querySelectorAll(".x").forEach(function (el) { el.remove(); });`' }
  ],
  summary: [
    '`element.remove()` takes an element — and everything inside it — off the page.',
    'Use `firstElementChild`, `lastElementChild` or `querySelector` to point at the child you want to remove.',
    'A NodeList has no `remove()`: loop with `forEach` to remove every match.',
    '`list.innerHTML = "";` clears everything inside a list but keeps the list.',
    'Check for `null` before removing something that might not exist, and update counters afterwards.'
  ]
});
