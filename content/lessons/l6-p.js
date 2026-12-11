JSA.project({
  id: 'l6-p',
  title: 'Playlist Manager',
  emoji: '🎵',
  difficulty: 'Intermediate',
  story: 'The school disco is on Friday and the DJ has called in sick! You have been asked to build the music system. It needs to keep the playlist in order, add and remove songs, move favourites to the top, show what is playing, and give everything a shuffle — all from the console.',
  objective: 'Build a console playlist manager that stores song titles and their lengths in two parallel arrays, and uses functions to add, remove, move, play and shuffle songs and print the playlist neatly with the total running time. It practises every array skill from Level 6 together with the loops, decisions and functions from earlier levels.',
  concepts: [
    'parallel arrays',
    'push() and pop()',
    'includes(), indexOf(), slice() and join()',
    'looping through arrays with for and for...of',
    'changing elements by index and swapping with a spare variable',
    'arrow functions with parameters and return',
    'if / else decisions',
    'Math.floor() and the remainder operator %'
  ],
  requirements: [
    'Song titles are stored in a `songs` array and their lengths (in seconds) in a parallel `durations` array — no objects.',
    '`formatTime(seconds)` returns a time like `"3:05"` (always two digits after the colon).',
    '`printPlaylist()` prints a heading with the number of songs and the total running time, then every song numbered from 1, with its length and a `▶` marker next to the song that is playing.',
    '`addSong(title, seconds)` adds a song to the end of both arrays, but refuses duplicates.',
    '`removeSong(title)` removes the song (and its duration) wherever it is, or prints `"Not found: <title>"`.',
    '`moveSong(title, newNumber)` moves a song to a new position (1 = top) and keeps the two arrays lined up.',
    '`nowPlaying()`, `nextSong()` (wrapping back to the first song after the last) and `upNext()` show what is playing and what is coming.',
    '`shuffle()` re-orders the playlist using a fixed "deal" pattern (even positions first, then odd), so the result is always the same and can be checked.'
  ],
  steps: [
    {
      title: '1. Set up the parallel arrays',
      text: 'Make a `songs` array of titles and a `durations` array of lengths in **seconds**, in the same order. `songs[0]` and `durations[0]` describe the same song. Add `let current = 0;` to remember the **index** of the song that is playing. The arrays are `const` because we will only ever change what is inside them.',
      code: `const songs = ["Pixel Parade", "Rainy Day Robots", "Moonlight Skateboard", "Dragon Disco"];
const durations = [185, 222, 241, 198];
let current = 0;`
    },
    {
      title: '2. Write formatTime',
      text: 'There are 60 seconds in a minute, so `Math.floor(seconds / 60)` gives whole minutes and `seconds % 60` gives the seconds left over. If the leftover is less than 10, put a `"0"` in front so 185 seconds shows as `3:05`, not `3:5`. Test it: `console.log(formatTime(185));` should print `3:05`.',
      code: `const formatTime = (totalSeconds) => {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  if (seconds < 10) {
    return minutes + ":0" + seconds;
  }
  return minutes + ":" + seconds;
};`
    },
    {
      title: '3. Add up the time and print the playlist',
      text: '`totalDuration()` uses the **total** pattern from lesson 6.8. `printPlaylist()` uses a `for` loop with an index, because it needs the index three times: to look up the parallel `durations[i]`, to print the number `i + 1`, and to compare with `current` for the ▶ marker.',
      code: `const printPlaylist = () => {
  console.log("=== My Playlist (" + songs.length + " songs, " + formatTime(totalDuration()) + ") ===");
  for (let i = 0; i < songs.length; i++) {
    let marker = "  ";
    if (i === current) {
      marker = "▶ ";
    }
    console.log(marker + (i + 1) + ". " + songs[i] + " (" + formatTime(durations[i]) + ")");
  }
};`
    },
    {
      title: '4. Add songs',
      text: 'Use `includes` to refuse duplicates, then `push` the title **and** the duration so both arrays stay the same length. Using `return` inside the `if` stops the function early.',
      code: `const addSong = (title, seconds) => {
  if (songs.includes(title)) {
    console.log("Already on the playlist: " + title);
    return;
  }
  songs.push(title);
  durations.push(seconds);
  console.log("Added: " + title);
};`
    },
    {
      title: '5. Remove songs from anywhere',
      text: '`pop` only removes the **last** item, so to remove from the middle we first find the song with `indexOf`, then move every later song **up one place** (like a queue shuffling forward), and finally `pop` the spare copy left on the end. Do the same to `durations`. If a song before the playing one is removed, `current` must go down by one so it still points at the same song.',
      code: `for (let i = index; i < songs.length - 1; i++) {
  songs[i] = songs[i + 1];
  durations[i] = durations[i + 1];
}
songs.pop();
durations.pop();`
    },
    {
      title: '6. Swap and move songs',
      text: 'Write `swap(a, b)` that swaps two songs **and** their durations using a spare variable (the swap puzzle from Level 2!). Then `moveSong` walks the song one step at a time towards its new spot, swapping with its neighbour each step — like someone politely swapping places along a row of chairs. If the playing song gets swapped, `current` moves with it.',
      code: `while (index > target) {
  swap(index, index - 1);
  index--;
}
while (index < target) {
  swap(index, index + 1);
  index++;
}`
    },
    {
      title: '7. Now playing, next and up next',
      text: '`nowPlaying()` prints `songs[current]`. `nextSong()` adds 1 to `current` and wraps back to 0 when it goes past the last index. `upNext()` uses `slice(current + 1)` to copy the songs after the current one and `join(", ")` to print them on one line.',
      code: `const nextSong = () => {
  current++;
  if (current >= songs.length) {
    current = 0;
  }
  nowPlaying();
};`
    },
    {
      title: '8. Shuffle with a fixed pattern',
      text: 'Real music apps use random numbers to shuffle, but then the output would be different every time and could not be checked. Instead, "deal" the songs like cards: first every song at an **even** index (0, 2, 4…), then every song at an **odd** index (1, 3, 5…). Build two new arrays with `push`, then copy them back into `songs` and `durations` with a loop (they are `const`, so we change the items rather than re-assigning). Finally, run the test sequence at the bottom of the starter.',
      code: `for (let i = 0; i < songs.length; i += 2) {
  newSongs.push(songs[i]);
  newDurations.push(durations[i]);
}
for (let i = 1; i < songs.length; i += 2) {
  newSongs.push(songs[i]);
  newDurations.push(durations[i]);
}`
    }
  ],
  starter: {
    html: '',
    css: '',
    js: `// ===== Playlist Manager =====
// Two PARALLEL arrays: songs[i] and durations[i] describe the same song.
const songs = ["Pixel Parade", "Rainy Day Robots", "Moonlight Skateboard", "Dragon Disco"];
const durations = [185, 222, 241, 198]; // in seconds
let current = 0; // the index of the song that is playing

// TODO 1: return seconds as "m:ss", e.g. 185 -> "3:05"
const formatTime = (totalSeconds) => {
  return "0:00";
};

// TODO 2: add up every number in durations and return the total
const totalDuration = () => {
  return 0;
};

// TODO 3: print the heading, then every song numbered from 1 with its time.
// Put "▶ " in front of the song at index current, and "  " in front of the others.
const printPlaylist = () => {
};

// TODO 4: if the title is already in songs, print "Already on the playlist: <title>".
// Otherwise push the title AND the seconds, then print "Added: <title>".
const addSong = (title, seconds) => {
};

// TODO 5: find the song with indexOf. If it is missing, print "Not found: <title>".
// Otherwise move every later song (and duration) up one place, pop both arrays,
// fix current, then print "Removed: <title>".
const removeSong = (title) => {
};

// TODO 6: swap the songs AND durations at indexes a and b (use a spare variable).
// If current was a, it becomes b (and the other way round).
const swap = (a, b) => {
};

// TODO 7: move the song one step at a time (using swap) until it reaches
// position newNumber (1 = top). Then print "Moved <title> to number <newNumber>".
// If the title or number is not valid, print "Cannot move <title> to number <newNumber>".
const moveSong = (title, newNumber) => {
};

// TODO 8: print "Now playing: <title> (<time>)", or "The playlist is empty!"
const nowPlaying = () => {
};

// TODO 9: go to the next song (back to the first after the last), then call nowPlaying()
const nextSong = () => {
};

// TODO 10: print "Up next: " and the songs after the current one, joined with ", ".
// If there are none, print "Up next: nothing - this is the last song!"
const upNext = () => {
};

// TODO 11: deal shuffle - even indexes first, then odd indexes.
// Copy the new order back into songs and durations, set current to 0, print "Shuffled!"
const shuffle = () => {
};

// ===== Test sequence (do not change) =====
printPlaylist();
addSong("Banana Boogie", 174);
addSong("Ocean Rocket", 263);
addSong("Pixel Parade", 185);
removeSong("Rainy Day Robots");
removeSong("Thunder Kazoo");
moveSong("Ocean Rocket", 1);
nowPlaying();
nextSong();
nextSong();
printPlaylist();
shuffle();
printPlaylist();
nowPlaying();
upNext();`
  },
  hints: [
    'Build and test one function at a time. Start with `formatTime` — try `console.log(formatTime(185));` and `console.log(formatTime(240));` (should be `3:05` and `4:00`).',
    'Every time you change `songs`, ask yourself: "Did I do exactly the same thing to `durations`?" If the two arrays get out of step, every time on the list will be wrong.',
    'For `printPlaylist`, use a classic `for` loop with `i`, not `for...of` — you need the index for `durations[i]`, for the number `i + 1`, and for the ▶ marker.',
    'To remove from the middle: after the "move everyone up" loop, the last song appears **twice** at the end. One `pop()` on each array fixes it.',
    'If your moved song ends up in the wrong place, add `console.log(songs);` inside the `while` loop to watch it step along.',
    'Trace the shuffle on paper with 5 cards numbered 0–4: deal 0, 2, 4 into one pile, then 1, 3 after them.'
  ],
  solution: {
    html: '',
    css: '',
    js: `// ===== Playlist Manager =====
// Two PARALLEL arrays: songs[i] and durations[i] describe the same song.
const songs = ["Pixel Parade", "Rainy Day Robots", "Moonlight Skateboard", "Dragon Disco"];
const durations = [185, 222, 241, 198]; // in seconds
let current = 0; // the index of the song that is playing

// Turn a number of seconds into "minutes:seconds", e.g. 185 -> "3:05"
const formatTime = (totalSeconds) => {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  if (seconds < 10) {
    return minutes + ":0" + seconds;
  }
  return minutes + ":" + seconds;
};

// Add up every duration
const totalDuration = () => {
  let total = 0;
  for (const seconds of durations) {
    total += seconds;
  }
  return total;
};

// Print the whole playlist neatly, with a marker on the song that is playing
const printPlaylist = () => {
  console.log("=== My Playlist (" + songs.length + " songs, " + formatTime(totalDuration()) + ") ===");
  for (let i = 0; i < songs.length; i++) {
    let marker = "  ";
    if (i === current) {
      marker = "▶ ";
    }
    console.log(marker + (i + 1) + ". " + songs[i] + " (" + formatTime(durations[i]) + ")");
  }
};

// Add a song to the end (no duplicates allowed)
const addSong = (title, seconds) => {
  if (songs.includes(title)) {
    console.log("Already on the playlist: " + title);
    return;
  }
  songs.push(title);
  durations.push(seconds);
  console.log("Added: " + title);
};

// Remove a song by its title
const removeSong = (title) => {
  const index = songs.indexOf(title);
  if (index === -1) {
    console.log("Not found: " + title);
    return;
  }
  // Every song after it moves up one place...
  for (let i = index; i < songs.length - 1; i++) {
    songs[i] = songs[i + 1];
    durations[i] = durations[i + 1];
  }
  // ...then the spare copy on the end is removed
  songs.pop();
  durations.pop();
  // Keep "now playing" pointing at the right song
  if (index < current) {
    current--;
  }
  if (current >= songs.length) {
    current = 0;
  }
  console.log("Removed: " + title);
};

// Swap two songs (and their durations) using a spare variable
const swap = (a, b) => {
  let spare = songs[a];
  songs[a] = songs[b];
  songs[b] = spare;
  spare = durations[a];
  durations[a] = durations[b];
  durations[b] = spare;
  // If the playing song moved, the marker moves with it
  if (current === a) {
    current = b;
  } else if (current === b) {
    current = a;
  }
};

// Move a song to a new number in the list (1 = top)
const moveSong = (title, newNumber) => {
  let index = songs.indexOf(title);
  const target = newNumber - 1;
  if (index === -1 || target < 0 || target >= songs.length) {
    console.log("Cannot move " + title + " to number " + newNumber);
    return;
  }
  // Step the song one place at a time until it reaches its new spot
  while (index > target) {
    swap(index, index - 1);
    index--;
  }
  while (index < target) {
    swap(index, index + 1);
    index++;
  }
  console.log("Moved " + title + " to number " + newNumber);
};

// Show the song that is playing
const nowPlaying = () => {
  if (songs.length === 0) {
    console.log("The playlist is empty!");
    return;
  }
  console.log("Now playing: " + songs[current] + " (" + formatTime(durations[current]) + ")");
};

// Skip to the next song, going back to the start after the last one
const nextSong = () => {
  current++;
  if (current >= songs.length) {
    current = 0;
  }
  nowPlaying();
};

// List the songs still to come
const upNext = () => {
  const later = songs.slice(current + 1);
  if (later.length === 0) {
    console.log("Up next: nothing - this is the last song!");
  } else {
    console.log("Up next: " + later.join(", "));
  }
};

// "Deal" shuffle: songs at even indexes first (0, 2, 4...), then odd indexes (1, 3, 5...)
const shuffle = () => {
  const newSongs = [];
  const newDurations = [];
  for (let i = 0; i < songs.length; i += 2) {
    newSongs.push(songs[i]);
    newDurations.push(durations[i]);
  }
  for (let i = 1; i < songs.length; i += 2) {
    newSongs.push(songs[i]);
    newDurations.push(durations[i]);
  }
  // Copy the new order back into our const arrays
  for (let i = 0; i < songs.length; i++) {
    songs[i] = newSongs[i];
    durations[i] = newDurations[i];
  }
  current = 0;
  console.log("Shuffled!");
};

// ===== Test sequence (do not change) =====
printPlaylist();
addSong("Banana Boogie", 174);
addSong("Ocean Rocket", 263);
addSong("Pixel Parade", 185);
removeSong("Rainy Day Robots");
removeSong("Thunder Kazoo");
moveSong("Ocean Rocket", 1);
nowPlaying();
nextSong();
nextSong();
printPlaylist();
shuffle();
printPlaylist();
nowPlaying();
upNext();`,
    output: `=== My Playlist (4 songs, 14:06) ===
▶ 1. Pixel Parade (3:05)
  2. Rainy Day Robots (3:42)
  3. Moonlight Skateboard (4:01)
  4. Dragon Disco (3:18)
Added: Banana Boogie
Added: Ocean Rocket
Already on the playlist: Pixel Parade
Removed: Rainy Day Robots
Not found: Thunder Kazoo
Moved Ocean Rocket to number 1
Now playing: Pixel Parade (3:05)
Now playing: Moonlight Skateboard (4:01)
Now playing: Dragon Disco (3:18)
=== My Playlist (5 songs, 17:41) ===
  1. Ocean Rocket (4:23)
  2. Pixel Parade (3:05)
  3. Moonlight Skateboard (4:01)
▶ 4. Dragon Disco (3:18)
  5. Banana Boogie (2:54)
Shuffled!
=== My Playlist (5 songs, 17:41) ===
▶ 1. Ocean Rocket (4:23)
  2. Moonlight Skateboard (4:01)
  3. Banana Boogie (2:54)
  4. Pixel Parade (3:05)
  5. Dragon Disco (3:18)
Now playing: Ocean Rocket (4:23)
Up next: Moonlight Skateboard, Banana Boogie, Pixel Parade, Dragon Disco`
  },
  explanation: [
    {
      title: 'Parallel arrays instead of objects',
      text: 'Each song has two facts: a title and a length. Without objects (coming in Level 7), we keep them in **two arrays that line up**: whatever index a title has in `songs`, its length has the same index in `durations`. The golden rule is that every change — push, pop, swap, move — must be done to **both** arrays, so they never get out of step.',
      code: `const songs = ["Pixel Parade", "Rainy Day Robots"];
const durations = [185, 222];
// songs[1] is "Rainy Day Robots" and durations[1] is its length: 222 seconds`
    },
    {
      title: 'Turning seconds into minutes and seconds',
      text: '`Math.floor(185 / 60)` is 3 (whole minutes — `Math.floor` rounds down), and `185 % 60` is 5 (the remainder: seconds left over). Because `"3:5"` looks wrong, the `if` adds a `"0"` in front of any seconds below 10, giving `"3:05"`. The total running time reuses the same function: 846 seconds becomes `14:06`.',
      code: `const minutes = Math.floor(totalSeconds / 60);
const seconds = totalSeconds % 60;
if (seconds < 10) {
  return minutes + ":0" + seconds;
}`
    },
    {
      title: 'Removing from the middle without a special method',
      text: '`pop` only removes from the end. So to remove "Rainy Day Robots" (index 1) from `["Pixel Parade", "Rainy Day Robots", "Moonlight Skateboard", "Dragon Disco"]`, the loop copies each later song one place up: the list becomes `["Pixel Parade", "Moonlight Skateboard", "Dragon Disco", "Dragon Disco"]`. Now the last song appears twice, so one `pop()` removes the spare. The loop stops at `songs.length - 1` because `songs[i + 1]` must always exist.',
      code: `for (let i = index; i < songs.length - 1; i++) {
  songs[i] = songs[i + 1];
  durations[i] = durations[i + 1];
}
songs.pop();
durations.pop();`
    },
    {
      title: 'Moving a song with neighbour swaps',
      text: 'To move "Ocean Rocket" from index 4 to index 0, `moveSong` swaps it with the song in front of it, again and again, until it arrives — four swaps. `swap` uses a spare variable so nothing is lost, and it swaps the durations too. It also keeps `current` pointing at the playing song: when Pixel Parade was pushed down from index 0 to 1, the ▶ marker went with it, which is why "Now playing" still showed Pixel Parade.',
      code: `const swap = (a, b) => {
  let spare = songs[a];
  songs[a] = songs[b];
  songs[b] = spare;
  // ...same for durations, then update current
};`
    },
    {
      title: 'Now playing, wrapping round, and up next',
      text: '`current` is just an index. `nextSong` adds 1, and if that goes past the last index it wraps back to 0, so the playlist loops forever. `upNext` uses `slice(current + 1)` to copy every song after the current one (without changing `songs`) and `join(", ")` to turn that copy into one tidy line.'
    },
    {
      title: 'A shuffle you can check',
      text: 'The "deal" shuffle takes indexes 0, 2, 4 and then 1, 3: for `[Ocean Rocket, Pixel Parade, Moonlight Skateboard, Dragon Disco, Banana Boogie]` that gives `[Ocean Rocket, Moonlight Skateboard, Banana Boogie, Pixel Parade, Dragon Disco]`. The new order is built in two **new** arrays with `push` (the "build a new list" pattern), then copied back into `songs` and `durations` item by item — we cannot write `songs = newSongs;` because `songs` is a `const`. Because there is no randomness, the output is the same every time, so it can be tested.'
    }
  ],
  mistakes: [
    {
      title: 'Only updating one of the parallel arrays',
      wrong: `songs.push("Banana Boogie");
// forgot durations!`,
      right: `songs.push("Banana Boogie");
durations.push(174);`,
      why: 'Now `songs` has one more item than `durations`, so the new song has no time (`formatTime(undefined)` prints `NaN:NaN`), and any later removal or swap will pair titles with the wrong lengths. Every change must happen to **both** arrays.'
    },
    {
      title: 'Using pop() to remove a chosen song',
      wrong: `const removeSong = (title) => {
  songs.pop();
  durations.pop();
};`,
      right: `const removeSong = (title) => {
  const index = songs.indexOf(title);
  // move later songs up, then pop
};`,
      why: '`pop` always removes the **last** song, whatever title you pass in. Find the song\'s index with `indexOf`, move the later songs up one place, and only then `pop` the spare copy on the end.'
    },
    {
      title: 'Forgetting the zero in formatTime',
      wrong: `return minutes + ":" + seconds;   // 185 -> "3:5"`,
      right: `if (seconds < 10) {
  return minutes + ":0" + seconds;  // 185 -> "3:05"
}
return minutes + ":" + seconds;`,
      why: 'Times always show two digits for the seconds. Without the extra `"0"`, 3 minutes 5 seconds looks like 3 minutes 50 seconds.'
    },
    {
      title: 'Swapping without a spare variable',
      wrong: `songs[a] = songs[b];
songs[b] = songs[a];   // both now hold the same song!`,
      right: `const spare = songs[a];
songs[a] = songs[b];
songs[b] = spare;`,
      why: 'The first line overwrites `songs[a]`, so its old value is lost before the second line can use it. A spare variable keeps a copy safe — just like the swap puzzle in Level 2.'
    }
  ],
  teacher: {
    overview: 'This project pulls the whole level together: parallel arrays, push/pop, indexOf/includes, slice/join, loops with indexes, swaps and the "build a new list" pattern — all wrapped in functions. The hardest ideas are removing from the middle and keeping `current` pointing at the right song. Expect two sessions. Success = a working playlist where they can explain how `removeSong` and `shuffle` work.',
    script: [
      'Before the screen: write the four starting songs on cards with their times on the back. Lay them in a row and put a coin on the first card as the "now playing" marker.',
      'Say: "We need to store a title AND a time for every song, but we do not have objects yet. So we keep two lists that line up." Show how card 2\'s front and back match `songs[2]` and `durations[2]`.',
      'Build `formatTime` first together. Ask: "How many whole minutes in 185 seconds? How many left over?" Introduce `Math.floor` and `%`, then test it in the playground.',
      'Let them write `totalDuration` and `printPlaylist` themselves (patterns from lesson 6.8). Check the ▶ marker logic.',
      'Act out `removeSong` with the cards: take out card 1, slide every later card up, notice the empty spot at the end. Then write the loop and the two `pop`s.',
      'Act out `moveSong` with neighbour swaps, moving the coin when the playing card moves. Then write `swap` and `moveSong`.',
      'Deal the cards for the shuffle: even spots into one pile, then odd spots. Write `shuffle`.',
      'Run the full test sequence and compare with the expected output line by line. Celebrate — then pick an extension.'
    ],
    questionsToAsk: [
      'Why do we need two arrays instead of one? (Each song has a title and a length, and we have not learned objects yet.)',
      'What must you always remember when changing `songs`? (Make the same change to `durations`.)',
      'Why can `removeSong` not just use `pop()`? (pop only removes the last item.)',
      'What does `185 % 60` give, and why do we need it? (5 — the seconds left over after taking out whole minutes.)',
      'Why is the shuffle "deterministic", and why does that help? (No randomness, so the output is the same every time and can be checked.)'
    ],
    watchFor: [
      'Arrays getting out of step because one change was only made to `songs`.',
      'Off-by-one errors in the "move up" loop (`i < songs.length - 1`).',
      'Confusing the song number shown to the user (starts at 1) with the index (starts at 0).',
      'Trying `songs = newSongs;` in the shuffle (a `const` cannot be re-assigned).',
      'Forgetting to update `current` when songs move or are removed.'
    ],
    explorerTips: 'Use the physical cards for every function before coding it. Build in this order: formatTime → printPlaylist (without the ▶ marker at first) → addSong → nowPlaying/nextSong → shuffle. Provide `swap` and `removeSong` as finished code they can read and explain rather than write. See the Explorer note for a smaller milestone.',
    challengerTips: 'Ask them to make `removeSong` keep the ▶ marker correct in every case, add a `longestSong()` function, a `moveToTop(title)` shortcut that reuses `moveSong`, and a second shuffle pattern (for example reversing pairs). Discuss why real apps use `Math.random()` and why we avoided it here.'
  },
  explorer: {
    note: 'Milestone version: build `formatTime`, `printPlaylist` (no ▶ marker), `addSong`, `nowPlaying` and `nextSong` only. Remove the other calls from the test sequence. Once that works, add the ▶ marker, then try `shuffle` — and read through the finished `removeSong` and `moveSong` with your teacher, explaining each line in your own words.'
  },
  challenger: {
    note: 'Stretch features: (1) `longestSong()` that prints the title and time of the longest song (track the index!). (2) `playlistUnder(minutes)` that builds and prints a new array of songs shorter than the given number of minutes. (3) A second shuffle, `pairSwap()`, that swaps songs 1↔2, 3↔4 and so on, using your `swap` function. (4) Make sure every function still behaves sensibly when the playlist is empty.'
  },
  extensions: [
    'Add a `longestSong()` and `shortestSong()` function that print the title and time.',
    'Add `moveToTop(title)` and `moveToBottom(title)` shortcuts that call `moveSong`.',
    'Add a `previousSong()` function that wraps from the first song back to the last.',
    'Add a `search(word)` function that prints every song whose title includes that word (strings have an `includes` method too!).',
    'Keep a `played` array: every time `nextSong()` runs, push the old song onto it, then print the listening history.',
    'Research the `splice()` array method and rewrite `removeSong` with it. Compare: which version is easier to understand?'
  ],
  quiz: [
    {
      q: 'In this project, what do `songs[2]` and `durations[2]` have in common?',
      options: ['Nothing — they are separate lists', 'They describe the same song: its title and its length', 'They are always equal', 'They are both numbers'],
      answer: 1,
      hint: 'The two arrays are parallel.',
      explain: 'Parallel arrays line up by index, so index 2 in both arrays refers to the same song.'
    },
    {
      q: 'What does `formatTime(65)` return?',
      options: ['"1:5"', '"0:65"', '"6:5"', '"1:05"'],
      answer: 3,
      hint: 'Whole minutes first, then the leftover seconds with two digits.',
      explain: '65 seconds is 1 whole minute (`Math.floor(65 / 60)`) and 5 seconds left over (`65 % 60`). Because 5 is below 10, a zero is added: `"1:05"`.'
    },
    {
      q: 'In `removeSong`, why is `pop()` called **after** the "move everyone up" loop?',
      options: ['The last song now appears twice, so pop removes the spare copy', 'To remove the song we searched for', 'To make the array longer', 'pop is not needed at all'],
      answer: 0,
      hint: 'Write out the array after the loop for a 4-song list.',
      explain: 'Moving every later song up one place leaves a duplicate of the last song at the end. `pop()` removes that spare copy.'
    },
    {
      q: 'Using the "deal" shuffle (even indexes first, then odd), what does `["A", "B", "C", "D"]` become?',
      options: ['["D", "C", "B", "A"]', '["B", "A", "D", "C"]', '["A", "C", "B", "D"]', '["A", "B", "C", "D"]'],
      answer: 2,
      hint: 'Indexes 0 and 2 first, then indexes 1 and 3.',
      explain: 'Even indexes 0 and 2 give A and C; odd indexes 1 and 3 give B and D. Result: `["A", "C", "B", "D"]`.'
    },
    {
      q: 'Why does the shuffle copy the new order back with a loop instead of writing `songs = newSongs;`?',
      options: ['Loops are always faster', '`songs` is a `const`, so it cannot be re-assigned — but its items can be changed', '`newSongs` is empty', 'Arrays cannot be copied'],
      answer: 1,
      hint: 'Remember what `const` does and does not allow.',
      explain: 'A `const` array cannot be pointed at a new array, but changing its elements one by one is allowed.'
    }
  ],
  flashcards: [
    { front: 'What are parallel arrays?', back: 'Two (or more) arrays that line up by index, e.g. `songs[i]` and `durations[i]` describe the same song.' },
    { front: 'How do you turn seconds into minutes and seconds?', back: '`Math.floor(s / 60)` for minutes, `s % 60` for the leftover seconds (add a "0" if below 10).' },
    { front: 'How do you remove an item from the middle using only lesson 6 tools?', back: 'Find it with `indexOf`, move every later item up one place, then `pop()` the spare copy on the end.' }
  ],
  summary: [
    'Parallel arrays let us store two facts per song without objects — but every change must be made to **both** arrays.',
    'Functions split the job into small, testable pieces: add, remove, move, play, shuffle and print.',
    '`includes`, `indexOf`, `push`, `pop`, `slice` and `join` do most of the heavy lifting.',
    'Removing from the middle = move later items up, then `pop`; moving = repeated neighbour swaps with a spare variable.',
    'A fixed "deal" shuffle gives the same result every time, so the program can be checked automatically.'
  ],
  consoleOnly: true
});
