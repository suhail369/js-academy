JSA.project({
  id: 'l9-p',
  title: 'Movie Night Picker',
  emoji: '🍿',
  difficulty: 'Advanced',
  story: 'Friday is movie night, and the whole family can never agree on what to watch! Your mission: build a **Movie Night Picker** that shows the film collection as cards, filters it by genre, age rating and title, and keeps a list of favourites that is still there after a refresh. When nobody can decide, one click picks tonight\'s movie.',
  objective: 'Build a web page that turns an array of movie objects into cards with `map` and template literals, filters them with `filter` (genre buttons, rating buttons and a search box), saves a favourites list to local storage as JSON so it survives a refresh, and adds up the favourites\' total running time with `reduce`. It practises almost every Level 9 skill in one app.',
  concepts: ['arrays of objects', 'template literals', 'map() and join()', 'filter()', 'reduce()', 'JSON.stringify / JSON.parse', 'localStorage', 'try/catch', 'event listeners', 'data- attributes'],
  requirements: [
    'The page must show one card per movie (emoji, title, genre, rating and minutes), built from the `movies` array with `map` and a template literal.',
    'Clicking a genre button must show only movies of that genre ("All" shows every genre), and the clicked button must be highlighted.',
    'Clicking a rating button must show only movies with that rating ("Any" shows every rating). Genre and rating filters must work together.',
    'Typing in the search box must show only movies whose title contains the typed text, ignoring capital letters.',
    'Each card must have a button to add or remove the movie from the favourites list.',
    'The favourites must be saved to local storage with `JSON.stringify`, and loaded with `JSON.parse` when the page starts, so they survive a refresh.',
    'The favourites panel must show the total running time of all favourites, worked out with `reduce`, in hours and minutes.',
    'A "Pick tonight\'s movie" button must choose a random movie from the favourites (or from the shown movies if there are no favourites).'
  ],
  steps: [
    {
      title: 'Step 1 — Meet the data',
      text: 'Open the starter. The `movies` array is already there: one object per film with an `id`, `emoji`, `title`, `genre`, `rating` and `minutes`. Everything on the page will be **built from this data**. Notice the variables that remember what the user chose: `currentGenre`, `currentRating` and `searchText`. All the films are made up, so feel free to add your own!',
      code: `const movies = [
  { id: 1, emoji: "🦙", title: "Robo-Llama Rescue", genre: "Comedy", rating: "U", minutes: 88 },
  // ...more movies
];

let currentGenre = "All";
let currentRating = "All";
let searchText = "";`
    },
    {
      title: 'Step 2 — One card from one movie',
      text: 'Write `movieCard(movie)`. It **returns a string of HTML** built with a template literal. The favourite button gets a `data-id` attribute: a custom label that stores which movie the button belongs to. We will read it later with `button.dataset.id`. If the movie is already a favourite, show "⭐ In favourites" instead of "☆ Add to favourites".',
      code: `function movieCard(movie) {
  let buttonText = "☆ Add to favourites";
  let buttonClass = "fav-btn";
  if (favourites.includes(movie.id)) {
    buttonText = "⭐ In favourites";
    buttonClass = "fav-btn saved";
  }
  return \`
    <article class="card">
      <div class="poster">\${movie.emoji}</div>
      <h3>\${movie.title}</h3>
      <p class="info">
        <span class="tag">\${movie.genre}</span>
        <span class="tag rating">\${movie.rating}</span>
        <span class="tag">\${movie.minutes} min</span>
      </p>
      <button class="\${buttonClass}" data-id="\${movie.id}">\${buttonText}</button>
    </article>
  \`;
}`
    },
    {
      title: 'Step 3 — Show all the cards with map',
      text: 'In `showMovies()`, use `map` to turn every movie into a card string, then `join("")` to glue the strings together into one big string of HTML. Putting it into `movieGrid.innerHTML` makes the browser build real elements from it. Also update the "Showing 10 of 10 movies" text.',
      code: `function showMovies() {
  const visible = getVisibleMovies();
  movieGrid.innerHTML = visible.map((movie) => movieCard(movie)).join("");
  countText.textContent = \`Showing \${visible.length} of \${movies.length} movies\`;
}`
    },
    {
      title: 'Step 4 — Filter with genre and rating buttons',
      text: 'Write `getVisibleMovies()` using `filter`. A movie stays if it passes **every** check: the genre matches (or the genre is "All"), the rating matches (or it is "All"), and the title includes the search text. Then give each genre button a click listener that stores its `data-genre` in `currentGenre`, moves the `active` class to the clicked button, and calls `showMovies()` again.',
      code: `function getVisibleMovies() {
  const search = searchText.trim().toLowerCase();
  return movies.filter((movie) => {
    const genreOk = currentGenre === "All" || movie.genre === currentGenre;
    const ratingOk = currentRating === "All" || movie.rating === currentRating;
    const searchOk = movie.title.toLowerCase().includes(search);
    return genreOk && ratingOk && searchOk;
  });
}

genreButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentGenre = button.dataset.genre;
    genreButtons.forEach((b) => b.classList.remove("active"));
    button.classList.add("active");
    showMovies();
  });
});`
    },
    {
      title: 'Step 5 — The search box',
      text: 'The `input` event fires every time a letter is typed or deleted. Store the box\'s value in `searchText` and redraw. Because both the title and the search text are turned into lowercase, typing "PICKLE" still finds "Planet Pickle". Do the rating buttons the same way as the genre buttons.',
      code: `searchBox.addEventListener("input", () => {
  searchText = searchBox.value;
  showMovies();
});`
    },
    {
      title: 'Step 6 — Add and remove favourites, and save them',
      text: '`favourites` is an array of movie ids. `toggleFavourite(id)` removes the id if it is already there (with `filter`) or adds it (with `push`). Then it **saves** the array with `JSON.stringify`, because local storage can only hold strings, and redraws both lists. After every `showMovies()`, attach click listeners to the new favourite buttons. `dataset.id` is always a string, so turn it into a number with `Number(...)`.',
      code: `function saveFavourites() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favourites));
}

function toggleFavourite(id) {
  if (favourites.includes(id)) {
    favourites = favourites.filter((favId) => favId !== id);
  } else {
    favourites.push(id);
  }
  saveFavourites();
  showMovies();
  showFavourites();
}

// at the end of showMovies():
movieGrid.querySelectorAll(".fav-btn").forEach((button) => {
  button.addEventListener("click", () => {
    toggleFavourite(Number(button.dataset.id));
  });
});`
    },
    {
      title: 'Step 7 — Load favourites when the page starts',
      text: 'Write `loadFavourites()`. On the very first visit nothing is saved, so `getItem` gives `null`: return an empty array. Otherwise `JSON.parse` the text. Wrap the parse in try/catch so a broken saved value cannot crash the app. Now refresh the page: your favourites are still there!',
      code: `function loadFavourites() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === null) {
    return [];
  }
  try {
    return JSON.parse(saved);
  } catch (error) {
    console.log("Saved favourites were broken, starting fresh.");
    return [];
  }
}`
    },
    {
      title: 'Step 8 — The favourites panel and total time with reduce',
      text: 'In `showFavourites()`, find the favourite movie objects with `filter`, build the list items with `map` + a template literal, and add up their minutes with `reduce` (starting value `0`!). `Math.floor(total / 60)` gives whole hours and `total % 60` gives the minutes left over.',
      code: `const favMovies = movies.filter((movie) => favourites.includes(movie.id));
const totalMinutes = favMovies.reduce((total, movie) => total + movie.minutes, 0);
const hours = Math.floor(totalMinutes / 60);
const mins = totalMinutes % 60;
runtimeText.textContent = \`\${favMovies.length} \${word} · \${hours} h \${mins} min in total\`;`
    },
    {
      title: 'Step 9 — Pick tonight\'s movie',
      text: 'Give the pick button a click listener. Choose from the favourites; if there are none, choose from the movies currently shown. `Math.floor(Math.random() * choices.length)` gives a random index. Show the winner with a template literal.',
      code: `pickBtn.addEventListener("click", () => {
  let choices = movies.filter((movie) => favourites.includes(movie.id));
  if (choices.length === 0) {
    choices = getVisibleMovies();
  }
  if (choices.length === 0) {
    pickResult.textContent = "Nothing to pick from. Try changing the filters!";
    return;
  }
  const winner = choices[Math.floor(Math.random() * choices.length)];
  pickResult.textContent = \`Tonight's movie: \${winner.emoji} \${winner.title}!\`;
});`
    }
  ],
  starter: {
    html: `<header class="hero">
  <h1>🍿 Movie Night Picker</h1>
  <p>Filter the collection, save your favourites, and let the app choose tonight's film!</p>
</header>

<section class="controls">
  <input id="search" type="text" placeholder="🔎 Search titles...">
  <div class="button-row">
    <span class="label">Genre:</span>
    <button class="genre-btn active" data-genre="All">All</button>
    <button class="genre-btn" data-genre="Comedy">😂 Comedy</button>
    <button class="genre-btn" data-genre="Adventure">🗺️ Adventure</button>
    <button class="genre-btn" data-genre="Sci-Fi">👽 Sci-Fi</button>
    <button class="genre-btn" data-genre="Mystery">🔍 Mystery</button>
  </div>
  <div class="button-row">
    <span class="label">Rating:</span>
    <button class="rating-btn active" data-rating="All">Any</button>
    <button class="rating-btn" data-rating="U">U</button>
    <button class="rating-btn" data-rating="PG">PG</button>
    <button class="rating-btn" data-rating="12">12</button>
  </div>
  <p id="countText" class="count"></p>
</section>

<main class="layout">
  <section id="movieGrid" class="grid"></section>
  <aside class="favourites">
    <h2>⭐ Our Favourites</h2>
    <ul id="favList"></ul>
    <p id="runtimeText" class="runtime"></p>
    <button id="pickBtn" class="pick-btn">🎲 Pick tonight's movie</button>
    <p id="pickResult" class="pick-result"></p>
  </aside>
</main>`,
    css: `* { box-sizing: border-box; }
body {
  margin: 0;
  font-family: "Trebuchet MS", Arial, sans-serif;
  background: #14102a;
  color: #f4f1ff;
}
.hero {
  text-align: center;
  padding: 24px 16px 12px;
  background: linear-gradient(135deg, #3b1d6e, #7a1f4f);
}
.hero h1 { margin: 0 0 6px; font-size: 2rem; }
.hero p { margin: 0; opacity: 0.9; }
.controls { padding: 16px; max-width: 1100px; margin: 0 auto; }
#search {
  width: 100%;
  padding: 10px 14px;
  font-size: 1rem;
  border-radius: 999px;
  border: 2px solid #5b4b8a;
  background: #221a40;
  color: #fff;
  margin-bottom: 12px;
}
.button-row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 8px; }
.label { font-weight: bold; width: 64px; }
.genre-btn, .rating-btn {
  padding: 6px 14px;
  border-radius: 999px;
  border: 2px solid #5b4b8a;
  background: transparent;
  color: #f4f1ff;
  cursor: pointer;
  font-size: 0.95rem;
}
.genre-btn.active, .rating-btn.active { background: #ffc94d; border-color: #ffc94d; color: #14102a; font-weight: bold; }
.count { opacity: 0.8; margin: 8px 0 0; }
.layout {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 20px;
  padding: 0 16px 32px;
  max-width: 1100px;
  margin: 0 auto;
}
@media (max-width: 760px) { .layout { grid-template-columns: 1fr; } }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: 14px; align-content: start; }
.card {
  background: #221a40;
  border-radius: 16px;
  padding: 14px;
  text-align: center;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
}
.poster { font-size: 3rem; background: #2f2557; border-radius: 12px; padding: 10px 0; }
.card h3 { font-size: 1.05rem; margin: 10px 0 6px; }
.info { display: flex; justify-content: center; flex-wrap: wrap; gap: 4px; margin: 0 0 10px; }
.tag { font-size: 0.75rem; background: #3a2f68; padding: 3px 8px; border-radius: 999px; }
.tag.rating { background: #2c7a5b; font-weight: bold; }
.fav-btn {
  width: 100%;
  padding: 8px;
  border-radius: 10px;
  border: none;
  background: #5b4b8a;
  color: #fff;
  cursor: pointer;
  font-size: 0.9rem;
}
.fav-btn.saved { background: #ffc94d; color: #14102a; font-weight: bold; }
.empty { opacity: 0.8; }
.favourites {
  background: #221a40;
  border-radius: 16px;
  padding: 16px;
  align-self: start;
  border: 2px solid #ffc94d;
}
.favourites h2 { margin-top: 0; font-size: 1.2rem; }
#favList { list-style: none; padding: 0; margin: 0 0 10px; }
#favList li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 6px;
  padding: 6px 0;
  border-bottom: 1px dashed #5b4b8a;
}
.remove-btn { background: transparent; border: none; color: #ff8fa3; cursor: pointer; font-size: 1rem; }
.runtime { font-weight: bold; color: #ffc94d; }
.pick-btn {
  width: 100%;
  padding: 12px;
  font-size: 1rem;
  border: none;
  border-radius: 12px;
  background: linear-gradient(135deg, #ff6f91, #ffc94d);
  color: #14102a;
  font-weight: bold;
  cursor: pointer;
}
.pick-result { font-size: 1.1rem; text-align: center; min-height: 1.4em; }`,
    js: `// ---------- The movie collection (all made-up films!) ----------
const movies = [
  { id: 1, emoji: "🦙", title: "Robo-Llama Rescue", genre: "Comedy", rating: "U", minutes: 88 },
  { id: 2, emoji: "🚀", title: "Galaxy Goalkeepers", genre: "Sci-Fi", rating: "PG", minutes: 104 },
  { id: 3, emoji: "☄️", title: "The Clockwork Comet", genre: "Adventure", rating: "PG", minutes: 112 },
  { id: 4, emoji: "🦖", title: "Detective Dinoclaw", genre: "Mystery", rating: "U", minutes: 79 },
  { id: 5, emoji: "🏴‍☠️", title: "Sky Pirates of Zephyria", genre: "Adventure", rating: "12", minutes: 126 },
  { id: 6, emoji: "🥞", title: "The Great Pancake Panic", genre: "Comedy", rating: "U", minutes: 85 },
  { id: 7, emoji: "👻", title: "Whispers in Gravel Lane", genre: "Mystery", rating: "12", minutes: 97 },
  { id: 8, emoji: "🥒", title: "Planet Pickle", genre: "Sci-Fi", rating: "U", minutes: 91 },
  { id: 9, emoji: "❄️", title: "Snowglobe Squad", genre: "Adventure", rating: "U", minutes: 94 },
  { id: 10, emoji: "🧦", title: "Attack of the Giant Socks", genre: "Comedy", rating: "PG", minutes: 83 }
];

const STORAGE_KEY = "movieNightFavourites";

// ---------- Local storage helpers ----------
function loadFavourites() {
  // TODO (Step 7): read STORAGE_KEY from localStorage.
  // If nothing is saved (null), return []. Otherwise return JSON.parse(...) of it (inside try/catch).
  return [];
}

function saveFavourites() {
  // TODO (Step 6): save the favourites array with JSON.stringify
}

// ---------- What the user has chosen ----------
let currentGenre = "All";
let currentRating = "All";
let searchText = "";
let favourites = loadFavourites();

// ---------- Page elements ----------
const movieGrid = document.getElementById("movieGrid");
const searchBox = document.getElementById("search");
const countText = document.getElementById("countText");
const favList = document.getElementById("favList");
const runtimeText = document.getElementById("runtimeText");
const pickBtn = document.getElementById("pickBtn");
const pickResult = document.getElementById("pickResult");
const genreButtons = document.querySelectorAll(".genre-btn");
const ratingButtons = document.querySelectorAll(".rating-btn");

// ---------- Filtering ----------
function getVisibleMovies() {
  // TODO (Steps 4–5): use movies.filter(...) to keep movies that match
  // currentGenre, currentRating AND searchText
  return movies;
}

// ---------- Drawing the page ----------
function movieCard(movie) {
  // TODO (Step 2): return a template literal with the card's HTML
  return "";
}

function showMovies() {
  // TODO (Step 3): map + join the visible movies into movieGrid.innerHTML,
  // update countText, then (Step 6) add click listeners to the .fav-btn buttons
}

function toggleFavourite(id) {
  // TODO (Step 6): add or remove the id, save, then redraw both lists
}

function showFavourites() {
  // TODO (Step 8): list the favourite movies and show the total time with reduce
}

// ---------- Event listeners ----------
// TODO (Step 4): genre buttons
// TODO (Step 5): rating buttons and the search box
// TODO (Step 9): the pick button

// ---------- Start! ----------
showMovies();
showFavourites();`
  },
  hints: [
    'Build one piece at a time and refresh after each step. Get the cards showing (Steps 2–3) before you touch filters or storage.',
    'A movie should stay in the filtered list only if **all three** checks pass, so combine them with `&&`.',
    'Search should ignore capital letters: turn both the title and the search text into lowercase before using `includes`.',
    'Click listeners on cards must be added **after** `innerHTML` is set, every time you redraw. Old buttons are thrown away when the HTML is replaced.',
    '`button.dataset.id` is a string like "3", but your ids are numbers. `favourites.includes("3")` is false! Use `Number(button.dataset.id)`.',
    'Local storage only holds strings: `JSON.stringify` the favourites array when saving and `JSON.parse` it when loading. Remember that the first visit gives `null`.',
    'Give `reduce` a starting value of `0` so an empty favourites list gives 0 minutes instead of crashing.'
  ],
  solution: {
    html: `<header class="hero">
  <h1>🍿 Movie Night Picker</h1>
  <p>Filter the collection, save your favourites, and let the app choose tonight's film!</p>
</header>

<section class="controls">
  <input id="search" type="text" placeholder="🔎 Search titles...">
  <div class="button-row">
    <span class="label">Genre:</span>
    <button class="genre-btn active" data-genre="All">All</button>
    <button class="genre-btn" data-genre="Comedy">😂 Comedy</button>
    <button class="genre-btn" data-genre="Adventure">🗺️ Adventure</button>
    <button class="genre-btn" data-genre="Sci-Fi">👽 Sci-Fi</button>
    <button class="genre-btn" data-genre="Mystery">🔍 Mystery</button>
  </div>
  <div class="button-row">
    <span class="label">Rating:</span>
    <button class="rating-btn active" data-rating="All">Any</button>
    <button class="rating-btn" data-rating="U">U</button>
    <button class="rating-btn" data-rating="PG">PG</button>
    <button class="rating-btn" data-rating="12">12</button>
  </div>
  <p id="countText" class="count"></p>
</section>

<main class="layout">
  <section id="movieGrid" class="grid"></section>
  <aside class="favourites">
    <h2>⭐ Our Favourites</h2>
    <ul id="favList"></ul>
    <p id="runtimeText" class="runtime"></p>
    <button id="pickBtn" class="pick-btn">🎲 Pick tonight's movie</button>
    <p id="pickResult" class="pick-result"></p>
  </aside>
</main>`,
    css: `* { box-sizing: border-box; }
body {
  margin: 0;
  font-family: "Trebuchet MS", Arial, sans-serif;
  background: #14102a;
  color: #f4f1ff;
}
.hero {
  text-align: center;
  padding: 24px 16px 12px;
  background: linear-gradient(135deg, #3b1d6e, #7a1f4f);
}
.hero h1 { margin: 0 0 6px; font-size: 2rem; }
.hero p { margin: 0; opacity: 0.9; }
.controls { padding: 16px; max-width: 1100px; margin: 0 auto; }
#search {
  width: 100%;
  padding: 10px 14px;
  font-size: 1rem;
  border-radius: 999px;
  border: 2px solid #5b4b8a;
  background: #221a40;
  color: #fff;
  margin-bottom: 12px;
}
.button-row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 8px; }
.label { font-weight: bold; width: 64px; }
.genre-btn, .rating-btn {
  padding: 6px 14px;
  border-radius: 999px;
  border: 2px solid #5b4b8a;
  background: transparent;
  color: #f4f1ff;
  cursor: pointer;
  font-size: 0.95rem;
}
.genre-btn.active, .rating-btn.active { background: #ffc94d; border-color: #ffc94d; color: #14102a; font-weight: bold; }
.count { opacity: 0.8; margin: 8px 0 0; }
.layout {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 20px;
  padding: 0 16px 32px;
  max-width: 1100px;
  margin: 0 auto;
}
@media (max-width: 760px) { .layout { grid-template-columns: 1fr; } }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: 14px; align-content: start; }
.card {
  background: #221a40;
  border-radius: 16px;
  padding: 14px;
  text-align: center;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
}
.poster { font-size: 3rem; background: #2f2557; border-radius: 12px; padding: 10px 0; }
.card h3 { font-size: 1.05rem; margin: 10px 0 6px; }
.info { display: flex; justify-content: center; flex-wrap: wrap; gap: 4px; margin: 0 0 10px; }
.tag { font-size: 0.75rem; background: #3a2f68; padding: 3px 8px; border-radius: 999px; }
.tag.rating { background: #2c7a5b; font-weight: bold; }
.fav-btn {
  width: 100%;
  padding: 8px;
  border-radius: 10px;
  border: none;
  background: #5b4b8a;
  color: #fff;
  cursor: pointer;
  font-size: 0.9rem;
}
.fav-btn.saved { background: #ffc94d; color: #14102a; font-weight: bold; }
.empty { opacity: 0.8; }
.favourites {
  background: #221a40;
  border-radius: 16px;
  padding: 16px;
  align-self: start;
  border: 2px solid #ffc94d;
}
.favourites h2 { margin-top: 0; font-size: 1.2rem; }
#favList { list-style: none; padding: 0; margin: 0 0 10px; }
#favList li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 6px;
  padding: 6px 0;
  border-bottom: 1px dashed #5b4b8a;
}
.remove-btn { background: transparent; border: none; color: #ff8fa3; cursor: pointer; font-size: 1rem; }
.runtime { font-weight: bold; color: #ffc94d; }
.pick-btn {
  width: 100%;
  padding: 12px;
  font-size: 1rem;
  border: none;
  border-radius: 12px;
  background: linear-gradient(135deg, #ff6f91, #ffc94d);
  color: #14102a;
  font-weight: bold;
  cursor: pointer;
}
.pick-result { font-size: 1.1rem; text-align: center; min-height: 1.4em; }`,
    js: `// ---------- The movie collection (all made-up films!) ----------
const movies = [
  { id: 1, emoji: "🦙", title: "Robo-Llama Rescue", genre: "Comedy", rating: "U", minutes: 88 },
  { id: 2, emoji: "🚀", title: "Galaxy Goalkeepers", genre: "Sci-Fi", rating: "PG", minutes: 104 },
  { id: 3, emoji: "☄️", title: "The Clockwork Comet", genre: "Adventure", rating: "PG", minutes: 112 },
  { id: 4, emoji: "🦖", title: "Detective Dinoclaw", genre: "Mystery", rating: "U", minutes: 79 },
  { id: 5, emoji: "🏴‍☠️", title: "Sky Pirates of Zephyria", genre: "Adventure", rating: "12", minutes: 126 },
  { id: 6, emoji: "🥞", title: "The Great Pancake Panic", genre: "Comedy", rating: "U", minutes: 85 },
  { id: 7, emoji: "👻", title: "Whispers in Gravel Lane", genre: "Mystery", rating: "12", minutes: 97 },
  { id: 8, emoji: "🥒", title: "Planet Pickle", genre: "Sci-Fi", rating: "U", minutes: 91 },
  { id: 9, emoji: "❄️", title: "Snowglobe Squad", genre: "Adventure", rating: "U", minutes: 94 },
  { id: 10, emoji: "🧦", title: "Attack of the Giant Socks", genre: "Comedy", rating: "PG", minutes: 83 }
];

const STORAGE_KEY = "movieNightFavourites";

// ---------- Local storage helpers ----------
function loadFavourites() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === null) {
    return [];
  }
  try {
    return JSON.parse(saved);
  } catch (error) {
    console.log("Saved favourites were broken, starting fresh.");
    return [];
  }
}

function saveFavourites() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favourites));
}

// ---------- What the user has chosen ----------
let currentGenre = "All";
let currentRating = "All";
let searchText = "";
let favourites = loadFavourites();

// ---------- Page elements ----------
const movieGrid = document.getElementById("movieGrid");
const searchBox = document.getElementById("search");
const countText = document.getElementById("countText");
const favList = document.getElementById("favList");
const runtimeText = document.getElementById("runtimeText");
const pickBtn = document.getElementById("pickBtn");
const pickResult = document.getElementById("pickResult");
const genreButtons = document.querySelectorAll(".genre-btn");
const ratingButtons = document.querySelectorAll(".rating-btn");

// ---------- Filtering ----------
function getVisibleMovies() {
  const search = searchText.trim().toLowerCase();
  return movies.filter((movie) => {
    const genreOk = currentGenre === "All" || movie.genre === currentGenre;
    const ratingOk = currentRating === "All" || movie.rating === currentRating;
    const searchOk = movie.title.toLowerCase().includes(search);
    return genreOk && ratingOk && searchOk;
  });
}

// ---------- Drawing the page ----------
function movieCard(movie) {
  let buttonText = "☆ Add to favourites";
  let buttonClass = "fav-btn";
  if (favourites.includes(movie.id)) {
    buttonText = "⭐ In favourites";
    buttonClass = "fav-btn saved";
  }
  return \`
    <article class="card">
      <div class="poster">\${movie.emoji}</div>
      <h3>\${movie.title}</h3>
      <p class="info">
        <span class="tag">\${movie.genre}</span>
        <span class="tag rating">\${movie.rating}</span>
        <span class="tag">\${movie.minutes} min</span>
      </p>
      <button class="\${buttonClass}" data-id="\${movie.id}">\${buttonText}</button>
    </article>
  \`;
}

function showMovies() {
  const visible = getVisibleMovies();
  if (visible.length === 0) {
    movieGrid.innerHTML = \`<p class="empty">No movies match. Try another filter! 🔎</p>\`;
  } else {
    movieGrid.innerHTML = visible.map((movie) => movieCard(movie)).join("");
  }
  countText.textContent = \`Showing \${visible.length} of \${movies.length} movies\`;

  movieGrid.querySelectorAll(".fav-btn").forEach((button) => {
    button.addEventListener("click", () => {
      toggleFavourite(Number(button.dataset.id));
    });
  });
}

function toggleFavourite(id) {
  if (favourites.includes(id)) {
    favourites = favourites.filter((favId) => favId !== id);
  } else {
    favourites.push(id);
  }
  saveFavourites();
  showMovies();
  showFavourites();
}

function showFavourites() {
  const favMovies = movies.filter((movie) => favourites.includes(movie.id));

  if (favMovies.length === 0) {
    favList.innerHTML = \`<li class="empty">No favourites yet. Tap ☆ on a movie!</li>\`;
    runtimeText.textContent = "";
    return;
  }

  favList.innerHTML = favMovies
    .map((movie) => \`<li>\${movie.emoji} \${movie.title} <button class="remove-btn" data-id="\${movie.id}">✖</button></li>\`)
    .join("");

  const totalMinutes = favMovies.reduce((total, movie) => total + movie.minutes, 0);
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  let word = "movies";
  if (favMovies.length === 1) {
    word = "movie";
  }
  runtimeText.textContent = \`\${favMovies.length} \${word} · \${hours} h \${mins} min in total\`;

  favList.querySelectorAll(".remove-btn").forEach((button) => {
    button.addEventListener("click", () => {
      toggleFavourite(Number(button.dataset.id));
    });
  });
}

// ---------- Event listeners ----------
genreButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentGenre = button.dataset.genre;
    genreButtons.forEach((b) => b.classList.remove("active"));
    button.classList.add("active");
    showMovies();
  });
});

ratingButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentRating = button.dataset.rating;
    ratingButtons.forEach((b) => b.classList.remove("active"));
    button.classList.add("active");
    showMovies();
  });
});

searchBox.addEventListener("input", () => {
  searchText = searchBox.value;
  showMovies();
});

pickBtn.addEventListener("click", () => {
  let choices = movies.filter((movie) => favourites.includes(movie.id));
  if (choices.length === 0) {
    choices = getVisibleMovies();
  }
  if (choices.length === 0) {
    pickResult.textContent = "Nothing to pick from. Try changing the filters!";
    return;
  }
  const winner = choices[Math.floor(Math.random() * choices.length)];
  pickResult.textContent = \`Tonight's movie: \${winner.emoji} \${winner.title}!\`;
});

// ---------- Start! ----------
showMovies();
showFavourites();
console.log(\`Movie Night Picker ready: \${movies.length} movies, favourites loaded: \${favourites.length}\`);`,
    output: `Movie Night Picker ready: 10 movies, favourites loaded: 0`
  },
  explanation: [
    {
      title: 'The data drives everything',
      text: 'The page never has movie cards typed into the HTML. Instead, the `movies` array is the **single source of truth**, and the page is **redrawn from the data** every time something changes. Three variables (`currentGenre`, `currentRating`, `searchText`) remember what the user chose, and `favourites` remembers which movie ids are saved. Change the data, call the draw functions, and the page updates.'
    },
    {
      title: 'filter + map + template literals = the movie grid',
      text: '`getVisibleMovies()` uses `filter` with three checks joined by `&&`. A check like `currentGenre === "All" || movie.genre === currentGenre` means "either we are not filtering by genre, or the genre matches". Then `showMovies()` uses `map` to turn each remaining movie into a card string with `movieCard`, and `join("")` glues them into one string for `innerHTML`.',
      code: `movieGrid.innerHTML = visible.map((movie) => movieCard(movie)).join("");`
    },
    {
      title: 'Buttons that remember which movie they belong to',
      text: 'Each favourite button carries a `data-id="3"` attribute. When it is clicked, `button.dataset.id` reads it back. Attributes are always text, so `Number(...)` turns "3" into 3 to match the ids in the array. Because `innerHTML` replaces all the old buttons, the click listeners are added again at the end of every `showMovies()`.',
      code: `toggleFavourite(Number(button.dataset.id));`
    },
    {
      title: 'Favourites that survive a refresh',
      text: 'Every time the favourites change, `saveFavourites()` stores them as JSON text, for example `[3,8]`. When the page loads, `loadFavourites()` reads that text back and `JSON.parse` turns it into a real array. On the first visit `getItem` gives `null`, so we start with `[]`, and try/catch protects us if the saved text is ever broken. The console message shows how many favourites were loaded: 0 on the first visit, more after you save some and refresh.',
      code: `localStorage.setItem(STORAGE_KEY, JSON.stringify(favourites));
// ...later, when the page starts:
return JSON.parse(saved);`
    },
    {
      title: 'reduce adds up the running time',
      text: '`favMovies.reduce((total, movie) => total + movie.minutes, 0)` starts at 0 and adds each favourite\'s minutes. For example, Planet Pickle (91) + The Clockwork Comet (112) = 203 minutes. `Math.floor(203 / 60)` is 3 hours, and `203 % 60` is 23 minutes left over, so the panel shows "2 movies · 3 h 23 min in total".'
    },
    {
      title: 'The random pick',
      text: '`Math.random()` gives a number from 0 up to (but not including) 1. Multiplying by `choices.length` and rounding down with `Math.floor` gives a random index from 0 to the last position. If there are no favourites, the picker uses whatever movies are currently shown, and if the filters hide everything it shows a friendly message instead of crashing.'
    }
  ],
  mistakes: [
    {
      title: 'Comparing a text id with a number id',
      wrong: `button.addEventListener("click", () => {
  toggleFavourite(button.dataset.id); // "3"
});`,
      right: `button.addEventListener("click", () => {
  toggleFavourite(Number(button.dataset.id)); // 3
});`,
      why: '`dataset` values are always strings. `favourites.includes("3")` is `false` when the array holds the number 3, so the button would keep adding duplicates and never remove anything. Convert with `Number(...)`.'
    },
    {
      title: 'Saving the array without JSON',
      wrong: `localStorage.setItem(STORAGE_KEY, favourites); // saved as "3,8"`,
      right: `localStorage.setItem(STORAGE_KEY, JSON.stringify(favourites)); // saved as "[3,8]"`,
      why: 'Local storage turns the array into the text `3,8`, which `JSON.parse` cannot read back, so the app breaks after a refresh. Always stringify arrays before saving.'
    },
    {
      title: 'Adding click listeners only once',
      wrong: `showMovies();
movieGrid.querySelectorAll(".fav-btn").forEach((button) => {
  button.addEventListener("click", () => toggleFavourite(Number(button.dataset.id)));
});
// works the first time, then the buttons go dead`,
      right: `function showMovies() {
  // ...set movieGrid.innerHTML...
  movieGrid.querySelectorAll(".fav-btn").forEach((button) => {
    button.addEventListener("click", () => toggleFavourite(Number(button.dataset.id)));
  });
}`,
      why: 'Setting `innerHTML` throws away the old buttons and builds brand-new ones without any listeners. Attach the listeners inside `showMovies()`, straight after the new HTML is created, so every redraw gets working buttons.'
    },
    {
      title: 'Search that cares about capital letters',
      wrong: `const searchOk = movie.title.includes(searchText);`,
      right: `const searchOk = movie.title.toLowerCase().includes(searchText.trim().toLowerCase());`,
      why: '`includes` is case-sensitive, so typing "pickle" would not find "Planet Pickle". Turn both sides into lowercase first (and `trim` removes accidental spaces).'
    }
  ],
  teacher: {
    overview: 'This project pulls together the whole of Level 9: template literals, map/filter/reduce, JSON, local storage and try/catch, plus Level 8 DOM skills. The key idea is **data-driven pages**: keep the information in arrays and variables, and redraw the page from that data whenever something changes. The "wow" moment is refreshing the page and seeing the favourites still there.',
    script: [
      'Show the finished app first. Click genres, search for "pickle", add two favourites, then **refresh**. Ask: "How did it remember?" (Local storage + JSON.)',
      'Sketch the plan on paper: data (movies, favourites, current choices) → functions that draw (showMovies, showFavourites) → events that change the data and redraw.',
      'Steps 1–3 together: get one card showing, then all ten with map + join. Celebrate the first card on screen.',
      'Steps 4–5: filters. Ask them to explain the `"All" ||` trick in their own words before typing it. Test combinations: Comedy + U should show 2 films (Robo-Llama Rescue and The Great Pancake Panic).',
      'Steps 6–7: favourites and storage. Deliberately use `button.dataset.id` without `Number` first, and let them discover the bug by watching the favourites list.',
      'Step 8: reduce for the running time. Ask them to predict the total for two favourites on paper before clicking.',
      'Step 9: the random pick. Then let them personalise: add their own made-up films, change the colours, invent new genres.',
      'Finish by asking each student to explain one function to the other, line by line.'
    ],
    questionsToAsk: [
      'Why do we redraw from the data instead of changing individual cards? (It is simpler: one function always shows the correct state, and the data is the single source of truth.)',
      'Why do we need `Number(button.dataset.id)`? (Attributes are strings, but our ids are numbers, and `includes` compares types exactly.)',
      'What is saved in local storage, and in what form? (The favourites array of ids, as JSON text like "[3,8]".)',
      'What does reduce give back for an empty favourites list, and why? (0, because the starting value is 0.)',
      'Why must the click listeners be added inside showMovies()? (innerHTML replaces the buttons, so the new ones need new listeners.)'
    ],
    watchFor: [
      'Comparing string ids with number ids.',
      'Forgetting JSON.stringify/JSON.parse around local storage.',
      'Adding event listeners once instead of after every redraw.',
      'Forgetting to call showMovies()/showFavourites() after changing the data, so the page looks "stuck".',
      'Case-sensitive search.'
    ],
    explorerTips: 'Split the build across two or three sessions. Session 1: cards with map (Steps 1–3). Session 2: genre buttons only, then the search box. Session 3: favourites with storage. The explorer milestone (below) skips the rating buttons and the random pick. Keep the finished solution open in another tab as a reference, and test after every few lines.',
    challengerTips: 'Ask for a "Suitable for" rating filter (U shows only U, PG shows U and PG, 12 shows everything) using an ordered array and `indexOf`. Add sorting buttons (shortest first, A–Z), a star score for each film saved in local storage, or a "watched" tick list. Ask them to refactor the genre and rating button code into one reusable function.'
  },
  explorer: {
    note: 'Explorer milestone: show all the cards with map and template literals, add the genre buttons and the search box, and make the favourite buttons save to local storage so they survive a refresh. You can leave out the rating buttons, the running time and the random pick at first, then add them one at a time when you are ready.'
  },
  challenger: {
    note: 'Challenger stretch: replace the exact rating buttons with a "Suitable for" filter (U → only U films; PG → U and PG; 12 → all films) using `const order = ["U", "PG", "12"];` and `order.indexOf(...)`. Then add a sort menu (A–Z, shortest, longest) and make the chosen genre, rating and sort survive a refresh too, saved as one settings object in local storage.'
  },
  extensions: [
    'Add a "⏱️ Under 90 minutes" toggle button that hides long films.',
    'Let users give each film 1–5 stars, save the ratings in local storage as an object, and show the average with reduce.',
    'Add a "Clear favourites" button that empties the array, removes the item from local storage and redraws.',
    'Count how many films are in each genre with reduce and show the numbers on the genre buttons, e.g. "😂 Comedy (3)".',
    'Make the random pick more exciting: show a few random titles quickly one after another with setTimeout before revealing the winner.'
  ],
  quiz: [
    {
      q: 'Which method turns the array of movies into an array of HTML card strings?',
      options: ['filter()', 'map()', 'reduce()', 'includes()'],
      answer: 1,
      hint: 'One item in, one transformed item out, same length.',
      explain: '`map` changes every movie object into a card string. `join("")` then glues the strings together.'
    },
    {
      q: 'Why does the solution use `Number(button.dataset.id)`?',
      options: [
        'To make the button bigger',
        'Because dataset values are strings, but the movie ids are numbers',
        'Because local storage needs numbers',
        'To pick a random movie'
      ],
      answer: 1,
      hint: 'What type are HTML attribute values?',
      explain: 'Attribute values are always text. `includes` would not match the string "3" with the number 3, so we convert it.'
    },
    {
      q: 'What is actually stored in local storage after favouriting movies 3 and 8?',
      options: ['The array [3, 8] as a real array', 'The movie cards as HTML', 'The text "[3,8]"', 'Nothing until the page closes'],
      answer: 2,
      hint: 'Local storage only holds strings, and we used JSON.stringify.',
      explain: '`JSON.stringify([3, 8])` gives the text "[3,8]", which is what sits in storage. JSON.parse turns it back into an array when the page loads.'
    },
    {
      q: 'What does this give for two favourites lasting 91 and 112 minutes?',
      code: 'const total = favMovies.reduce((sum, m) => sum + m.minutes, 0);\nconsole.log(Math.floor(total / 60), total % 60);',
      options: ['3 23', '203 0', '2 43', '3 20'],
      answer: 0,
      hint: '91 + 112 = 203. How many whole hours is that, and how many minutes are left over?',
      explain: '203 minutes is 3 whole hours (180 minutes) with 23 minutes left over, so it prints `3 23`.'
    },
    {
      q: 'Why are the favourite-button click listeners added inside `showMovies()`?',
      options: [
        'Because event listeners only work inside functions',
        'To make the page load faster',
        'Because the genre buttons need them',
        'Because setting innerHTML creates brand-new buttons that have no listeners yet'
      ],
      answer: 3,
      hint: 'What happens to the old buttons when innerHTML is replaced?',
      explain: 'Every redraw throws the old buttons away and builds new ones. The new buttons need their own listeners, so we add them right after the HTML is created.'
    }
  ],
  flashcards: [
    { front: 'What does "data-driven page" mean?', back: 'The information lives in arrays/variables, and the page is redrawn from that data whenever it changes.' },
    { front: 'How do you read a data-id attribute in JavaScript?', back: 'element.dataset.id (always a string, so use Number(...) for numbers).' },
    { front: 'How do the favourites survive a refresh?', back: 'They are saved with localStorage.setItem(key, JSON.stringify(array)) and loaded with JSON.parse(localStorage.getItem(key)).' }
  ],
  summary: [
    'The `movies` array is the single source of truth, and the page is redrawn from data with `filter`, `map` and template literals.',
    'Several filters work together by combining checks with `&&`, and `"All" ||` lets a filter be switched off.',
    'Favourites are saved as JSON text in local storage and loaded with `JSON.parse` (with a default and try/catch), so they survive a refresh.',
    '`reduce` with a starting value of 0 adds up the running time; `Math.floor` and `%` turn minutes into hours and minutes.',
    '`data-` attributes let buttons remember which movie they belong to; convert them with `Number()` and add listeners after every redraw.'
  ]
});
