JSA.project({
  id: 'l10-10',
  title: 'Personal Portfolio Website',
  emoji: '🌟',
  difficulty: 'Intermediate',
  story: 'Real developers have a **portfolio**: one web page that says "this is me, and this is what I can build". Now it is your turn! You will build your own personal website with an about-me section, your skills, cards for the projects you have made on this course, a dark/light theme switch that remembers your choice, smooth scrolling and a contact form that checks what visitors type.',
  objective: 'Build a one-page portfolio that is easy to make your own: change one `profile` object and two arrays, and the whole page updates. Skills and project cards are generated from data, the theme toggle uses CSS variables and is saved in localStorage, the menu scrolls smoothly to each section, and the contact form validates name, email and message and then shows a thank-you message (nothing is really sent). It practises arrays of objects, DOM building, classList, localStorage, form events and validation.',
  concepts: ['objects and arrays of objects', 'createElement and textContent', 'a reusable helper function', 'CSS variables and classList.toggle()', 'localStorage', 'scrollIntoView()', 'form submit and preventDefault()', 'input validation'],
  requirements: [
    'The page has a sticky menu, an about-me section, a skills section, a projects section, a contact section and a footer.',
    'The name, emoji, tagline and about text come from one `profile` object; changing `profile.name` updates **every** place the name appears.',
    'The skills list is generated from an array, showing each skill with an emoji and a 0–5 star rating.',
    'The project cards are generated from an array of objects (emoji, title, description, tags) using `createElement` and `textContent`.',
    'A theme button switches between light and dark, and the choice is saved in localStorage and restored when the page loads.',
    'Clicking a menu link scrolls smoothly to its section.',
    'The contact form checks that the name is not empty, the email looks like an email, and the message has at least 10 characters, showing a red message under each problem.',
    'When the form is valid, it is replaced by a thank-you message that uses the visitor\'s name, plus a button to send another. Nothing is really sent.'
  ],
  steps: [
    {
      title: 'Step 1 — Make it yours: the profile object',
      text: 'Look at the HTML first: there is a `<nav>` menu, then sections with the ids `about`, `skills`, `projects` and `contact`. Wherever your name should appear, there is a `<span class="my-name">Your Name</span>`. At the top of the JavaScript is a `profile` object. **Change it to your own details** — but stay safe online: use your first name (or a nickname) only, and never put your address, school, phone number or photo on a website. Then write `fillProfile()`: it uses `querySelectorAll(".my-name")` to change *every* name span at once, and fills in the emoji, tagline and about text.',
      code: `const profile = {
  name: "Your Name",          // ✏️ your first name or nickname
  emoji: "🧑‍💻",              // ✏️ pick an emoji that is you
  tagline: "Young coder · puzzle fan · future game designer",
  about: "Hi! I am learning JavaScript and I love building games..."
};

function fillProfile() {
  document.querySelectorAll(".my-name").forEach((element) => {
    element.textContent = profile.name;
  });
  avatar.textContent = profile.emoji;
  tagline.textContent = profile.tagline;
  aboutText.textContent = profile.about;
}`
    },
    {
      title: 'Step 2 — A helper to build elements, and the skills list',
      text: 'You will create lots of elements, so write a small helper first: `makeElement(tag, className, text)` creates the element, sets its class and its `textContent`, and returns it. That saves three lines every time! Then make the skills. Each skill object has a `level` from 0 to 5. `"★".repeat(3)` gives `"★★★"`, so `"★".repeat(level) + "☆".repeat(5 - level)` draws filled and empty stars. Careful: `repeat` crashes on a negative number, so first **clamp** the level to between 0 and 5 with `Math.min` and `Math.max`.',
      code: `function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

function makeStars(level) {
  const stars = Math.max(0, Math.min(5, Math.round(level)));
  return "★".repeat(stars) + "☆".repeat(5 - stars);
}`
    },
    {
      title: 'Step 3 — Project cards from an array of objects',
      text: 'Each project is an object: `emoji`, `title`, `description` and an array of `tags`. Write `createProjectCard(project)` that builds an `<article class="card">` with the emoji, an `<h3>` title, a `<p>` description and a row of tag `<span>`s (a `forEach` inside a `forEach`!). Then `renderProjects()` empties the grid and adds one card per project. To add a new project to your website later, you only add an object to the array — no new HTML.',
      code: `function createProjectCard(project) {
  const card = makeElement("article", "card", "");
  card.appendChild(makeElement("div", "card-emoji", project.emoji));
  card.appendChild(makeElement("h3", "", project.title));
  card.appendChild(makeElement("p", "", project.description));

  const tags = makeElement("div", "tags", "");
  project.tags.forEach((tag) => {
    tags.appendChild(makeElement("span", "tag", tag));
  });
  card.appendChild(tags);
  return card;
}`
    },
    {
      title: 'Step 4 — How the theme works: CSS variables',
      text: 'Open the CSS. At the top, `:root` defines **CSS variables** — named colours like `--bg` and `--text`. Everything else uses them: `background: var(--bg);`. The rule `body.dark { … }` gives the same variables **different values**. So switching the whole site to dark needs just one thing: adding the class `dark` to `<body>`. Write `applyTheme(theme)`: `classList.toggle("dark", isDark)` adds or removes the class, and the button text changes to show what clicking will do next.',
      code: `function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark", isDark);
  if (isDark) {
    themeBtn.textContent = "☀️ Light";
  } else {
    themeBtn.textContent = "🌙 Dark";
  }
}`
    },
    {
      title: 'Step 5 — The theme button that remembers',
      text: 'When the button is clicked, work out the **new** theme (if the body is dark now, the new theme is light, and the other way round), apply it and save it with `localStorage.setItem`. When the page loads, read the saved theme with `localStorage.getItem` and apply it. If nothing was saved yet, `getItem` gives `null`, and `applyTheme(null)` simply picks light — no special case needed.',
      code: `const THEME_KEY = "portfolio-theme";

themeBtn.addEventListener("click", () => {
  let newTheme = "dark";
  if (document.body.classList.contains("dark")) {
    newTheme = "light";
  }
  applyTheme(newTheme);
  localStorage.setItem(THEME_KEY, newTheme);
});

applyTheme(localStorage.getItem(THEME_KEY)); // on page load`
    },
    {
      title: 'Step 6 — Smooth-scrolling menu',
      text: 'Each menu link points at a section with a `#`, like `href="#skills"`. Select every link whose `href` starts with `#` using the CSS selector `"a[href^=\'#\']"` (`^=` means "starts with"). On click, find the section with `document.querySelector(link.getAttribute("href"))`, stop the normal jump with `event.preventDefault()`, and glide there with `scrollIntoView({ behavior: "smooth" })`. The CSS gives each section `scroll-margin-top` so the sticky menu does not cover its heading.',
      code: `document.querySelectorAll("a[href^='#']").forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});`
    },
    {
      title: 'Step 7 — Listen to the contact form',
      text: 'A `<form>` fires a `submit` event when its button is clicked or Enter is pressed. Normally the browser would then send the form somewhere and reload the page — we do not want that, so the first line is `event.preventDefault()`. The form has the attribute `novalidate`, which switches off the browser\'s own pop-up checks so that **our** JavaScript can do the checking with friendly messages.',
      code: `contactForm.addEventListener("submit", (event) => {
  event.preventDefault(); // no real sending, no page reload
  if (!validateForm()) {
    return; // something is wrong — the errors are already showing
  }
  showThanks(nameInput.value.trim());
});`
    },
    {
      title: 'Step 8 — Validate every field',
      text: '**Validation** means checking input before using it. Write `showError(errorElement, input, text)`: it puts the text in the red line under the field and adds the `invalid` class to the input (or removes it when the text is `""`). Write `looksLikeEmail(text)`: there must be an `@` that is not the first character, a `.` somewhere after it (but not straight after the `@` and not at the very end), and no spaces. Then `validateForm()` checks all three fields — **every** field, not stopping at the first problem — and returns `true` only if all are fine.',
      code: `function looksLikeEmail(text) {
  const at = text.indexOf("@");
  const dot = text.lastIndexOf(".");
  return at > 0 && dot > at + 1 && dot < text.length - 1 && !text.includes(" ");
}`
    },
    {
      title: 'Step 9 — Say thank you',
      text: 'When everything is valid, hide the form, show the thank-you box and put a message in it that uses the visitor\'s name. Use `textContent` — the name was typed by a visitor, so it must never be treated as HTML. Be honest in the message: this is a practice form and nothing is really sent. Then `reset()` the form to empty all its boxes. The **Send another** button swaps the two boxes back.',
      code: `function showThanks(name) {
  thanksText.textContent = \`Thanks, \${name}! I will read your message soon.\`;
  contactForm.classList.add("hidden");
  thanks.classList.remove("hidden");
  contactForm.reset();
}`
    },
    {
      title: 'Step 10 — Footer year and start everything',
      text: 'The footer shows the current year using `new Date().getFullYear()`, so it never goes out of date. Finally, at the bottom of the file, call everything once to build the page: `fillProfile()`, `renderSkills()`, `renderProjects()` and `applyTheme(...)` with the saved theme.',
      code: `yearSpan.textContent = new Date().getFullYear();
fillProfile();
renderSkills();
renderProjects();
applyTheme(localStorage.getItem(THEME_KEY));`
    },
    {
      title: 'Step 11 — Personalise and test',
      text: 'Now make it truly yours: change the `profile`, set your real skill levels, and add a card for every project you are proud of (and remove any you have not built). Then test:\n- Every menu link scrolls to the right section.\n- Switch to dark, **refresh** — still dark? Switch back, refresh — still light?\n- Send the form empty, with a bad email like `sam@example`, and with a short message. Do the right errors appear?\n- Send a valid message. Does the thank-you show your visitor\'s name?\n- Try a skill level of 7 or -2. Does the page still work?'
    }
  ],
  starter: {
    html: `<nav class="nav">
  <a href="#about" class="logo">✨ <span class="my-name">Your Name</span></a>
  <div class="nav-links">
    <a href="#about">About</a>
    <a href="#skills">Skills</a>
    <a href="#projects">Projects</a>
    <a href="#contact">Contact</a>
  </div>
  <button id="theme-btn" class="theme-btn">🌙 Dark</button>
</nav>

<header id="about" class="section hero">
  <div id="avatar" class="avatar">🧑‍💻</div>
  <h1>Hi, I'm <span class="my-name">Your Name</span>!</h1>
  <p id="tagline" class="tagline">Your tagline goes here</p>
  <p id="about-text" class="about-text">A few sentences about you go here.</p>
  <a href="#projects" class="btn">See my projects ⬇️</a>
</header>

<section id="skills" class="section">
  <h2>🛠️ My Skills</h2>
  <ul id="skills-list" class="skills-list"></ul>
</section>

<section id="projects" class="section">
  <h2>🚀 My Projects</h2>
  <div id="project-grid" class="project-grid"></div>
</section>

<section id="contact" class="section">
  <h2>📬 Say Hello</h2>
  <form id="contact-form" class="contact-form" novalidate>
    <label for="name-input">Your name</label>
    <input id="name-input" type="text" maxlength="40" autocomplete="off">
    <p id="name-error" class="error"></p>

    <label for="email-input">Your email</label>
    <input id="email-input" type="email" maxlength="80" autocomplete="off" placeholder="sam@example.com">
    <p id="email-error" class="error"></p>

    <label for="message-input">Message</label>
    <textarea id="message-input" rows="4" maxlength="500"></textarea>
    <p id="message-error" class="error"></p>

    <button type="submit" class="btn">Send message ✉️</button>
  </form>

  <div id="thanks" class="thanks hidden">
    <p class="thanks-emoji">🎉</p>
    <p id="thanks-text" class="thanks-text">Thanks!</p>
    <p class="small">(This is a practice form, so nothing was really sent.)</p>
    <button id="again-btn" class="btn">Send another</button>
  </div>
</section>

<footer class="footer">
  Made with 💛 and JavaScript by <span class="my-name">Your Name</span> · <span id="year">2026</span>
</footer>`,
    css: `:root {
  --bg: #fdf8f3;
  --surface: #ffffff;
  --text: #1f2937;
  --muted: #6b7280;
  --accent: #ea580c;
  --accent-soft: #ffedd5;
  --border: #f3e8dc;
  --error: #dc2626;
  --shadow: 0 8px 24px rgba(31, 41, 55, 0.08);
}
body.dark {
  --bg: #0f172a;
  --surface: #1e293b;
  --text: #f1f5f9;
  --muted: #94a3b8;
  --accent: #fb923c;
  --accent-soft: #431407;
  --border: #334155;
  --error: #f87171;
  --shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
  line-height: 1.6;
  color: var(--text);
  background: var(--bg);
  transition: background 0.3s, color 0.3s;
}
.nav {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 12px 20px;
  background: var(--surface);
  border-bottom: 2px solid var(--border);
}
.logo { font-size: 1.1rem; font-weight: bold; color: var(--accent); text-decoration: none; }
.nav-links { display: flex; flex-wrap: wrap; gap: 4px; }
.nav-links a { padding: 6px 10px; color: var(--text); text-decoration: none; border-radius: 999px; }
.nav-links a:hover { background: var(--accent-soft); }
.theme-btn {
  padding: 8px 14px;
  font-size: 0.95rem;
  color: var(--text);
  background: var(--accent-soft);
  border: 2px solid var(--accent);
  border-radius: 999px;
  cursor: pointer;
}
.section { max-width: 900px; margin: 0 auto; padding: 48px 20px; scroll-margin-top: 70px; }
.hero { text-align: center; }
.avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 120px;
  height: 120px;
  margin: 0 auto 12px;
  font-size: 4rem;
  background: var(--accent-soft);
  border: 4px solid var(--accent);
  border-radius: 50%;
}
h1 { margin: 0; font-size: 2.2rem; }
h2 { margin: 0 0 20px; font-size: 1.7rem; }
.tagline { margin: 6px 0; font-weight: bold; color: var(--accent); }
.about-text { max-width: 600px; margin: 12px auto 20px; color: var(--muted); }
.btn {
  display: inline-block;
  padding: 12px 24px;
  font-size: 1rem;
  font-weight: bold;
  color: #ffffff;
  background: var(--accent);
  border: none;
  border-radius: 999px;
  text-decoration: none;
  cursor: pointer;
  transition: transform 0.15s;
}
.btn:hover { transform: translateY(-2px); }
.skills-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.skill {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  background: var(--surface);
  border: 2px solid var(--border);
  border-radius: 14px;
  box-shadow: var(--shadow);
}
.skill-emoji { font-size: 1.6rem; }
.skill-name { flex: 1; font-weight: bold; }
.stars { color: #f59e0b; letter-spacing: 1px; }
.project-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 16px; }
.card {
  padding: 20px;
  background: var(--surface);
  border: 2px solid var(--border);
  border-radius: 18px;
  box-shadow: var(--shadow);
  transition: transform 0.2s;
}
.card:hover { transform: translateY(-4px); }
.card-emoji { font-size: 2.4rem; }
.card h3 { margin: 6px 0; }
.card p { margin: 0 0 12px; color: var(--muted); }
.tags { display: flex; flex-wrap: wrap; gap: 6px; }
.tag { padding: 2px 10px; font-size: 0.8rem; color: var(--accent); background: var(--accent-soft); border-radius: 999px; }
.contact-form,
.thanks {
  max-width: 520px;
  padding: 24px;
  background: var(--surface);
  border: 2px solid var(--border);
  border-radius: 18px;
  box-shadow: var(--shadow);
}
.contact-form label { display: block; margin-top: 10px; font-weight: bold; }
.contact-form input,
.contact-form textarea {
  width: 100%;
  margin-top: 4px;
  padding: 10px 12px;
  font: inherit;
  color: var(--text);
  background: var(--bg);
  border: 2px solid var(--border);
  border-radius: 10px;
}
.contact-form .invalid { border-color: var(--error); }
.contact-form input:focus,
.contact-form textarea:focus { outline: none; border-color: var(--accent); }
.error { min-height: 1.2em; margin: 4px 0 0; font-size: 0.9rem; color: var(--error); }
.contact-form .btn { margin-top: 12px; }
.thanks { text-align: center; }
.thanks-emoji { margin: 0; font-size: 3rem; }
.thanks-text { font-size: 1.15rem; font-weight: bold; }
.small { font-size: 0.85rem; color: var(--muted); }
.hidden { display: none !important; }
.footer { padding: 24px; text-align: center; color: var(--muted); border-top: 2px solid var(--border); }
@media (max-width: 600px) {
  .nav { justify-content: center; }
  h1 { font-size: 1.8rem; }
  .section { padding: 36px 16px; }
}`,
    js: `// 🌟 My Portfolio Website — starter
// Each TODO number matches a step in the lesson.

// ✏️ MAKE IT YOURS! Change these details to your own.
// Stay safe online: first name or nickname only — never your address,
// school, phone number or a photo.
const profile = {
  name: "Your Name",
  emoji: "🧑‍💻",
  tagline: "Young coder · puzzle fan · future game designer",
  about: "Hi! I am learning JavaScript and I love building games and apps that people can actually use. When I am not coding, you will find me playing football, drawing comics or reading about space."
};

// ✏️ Your skills: level is from 0 to 5 stars
const skills = [
  { emoji: "🟨", name: "JavaScript", level: 4 },
  { emoji: "🧱", name: "HTML", level: 4 },
  { emoji: "🎨", name: "CSS", level: 3 },
  { emoji: "🧩", name: "Problem solving", level: 4 },
  { emoji: "🎮", name: "Game design", level: 3 },
  { emoji: "🤝", name: "Teamwork", level: 5 }
];

// ✏️ Your projects: add a card for everything you are proud of
const projects = [
  { emoji: "📝", title: "To-Do List", description: "Add, tick off and delete tasks — and they are still there after a refresh.", tags: ["DOM", "localStorage", "JSON"] },
  { emoji: "🧠", title: "Brain Blast Quiz", description: "A multiple-choice quiz with instant feedback, a progress bar and fair shuffling.", tags: ["arrays", "events"] },
  { emoji: "🌦️", title: "Weather Finder", description: "Type any city and see its live weather from a real API.", tags: ["fetch", "async/await"] }
];

// Elements (already grabbed for you)
const avatar = document.getElementById("avatar");
const tagline = document.getElementById("tagline");
const aboutText = document.getElementById("about-text");
const skillsList = document.getElementById("skills-list");
const projectGrid = document.getElementById("project-grid");
const themeBtn = document.getElementById("theme-btn");
const contactForm = document.getElementById("contact-form");
const nameInput = document.getElementById("name-input");
const emailInput = document.getElementById("email-input");
const messageInput = document.getElementById("message-input");
const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const messageError = document.getElementById("message-error");
const thanks = document.getElementById("thanks");
const thanksText = document.getElementById("thanks-text");
const againBtn = document.getElementById("again-btn");
const yearSpan = document.getElementById("year");

// TODO 1: Fill every .my-name span, the avatar, tagline and about text from profile
function fillProfile() {
}

// TODO 2: A helper to build elements + the skills list with stars
function makeElement(tag, className, text) {
}

function makeStars(level) {
  // clamp level to 0–5, then "★".repeat(...) + "☆".repeat(...)
  return "";
}

function renderSkills() {
}

// TODO 3: Project cards from the projects array
function createProjectCard(project) {
}

function renderProjects() {
}

// TODO 4: Apply a theme ("dark" or "light") by toggling the "dark" class on <body>
const THEME_KEY = "portfolio-theme";

function applyTheme(theme) {
}

// TODO 5: The theme button — switch, apply and SAVE in localStorage


// TODO 6: Smooth scrolling for every link whose href starts with #


// TODO 7: Listen for the contact form's submit event (preventDefault!)


// TODO 8: Validation helpers
function showError(errorElement, input, text) {
}

function looksLikeEmail(text) {
  return false;
}

function validateForm() {
  return false;
}

// TODO 9: The thank-you message + "Send another" button
function showThanks(name) {
}

// TODO 10: Footer year, then build the page:
// fillProfile(); renderSkills(); renderProjects(); applyTheme(localStorage.getItem(THEME_KEY));
`
  },
  hints: [
    'Build the page from the top down and check it in the preview after each step: profile first, then skills, then projects.',
    'If nothing appears in the skills or projects section, check that you call `renderSkills()` and `renderProjects()` at the bottom of the file.',
    'Test `makeStars` in the console before using it: `makeStars(3)` should give `"★★★☆☆"` and `makeStars(9)` should give `"★★★★★"`.',
    'If the theme does not change, open DevTools and look at `<body>` — does the `dark` class appear when you click? If it does, check the CSS variables; if not, check `applyTheme`.',
    'If the page jumps or reloads when you submit the form, `event.preventDefault()` is missing or not the first line of the listener.',
    'Test `looksLikeEmail` with a few tricky emails in the console: `"sam@example.com"` (true), `"sam@example"` (false), `"@example.com"` (false), `"sam@.com"` (false).'
  ],
  solution: {
    html: `<nav class="nav">
  <a href="#about" class="logo">✨ <span class="my-name">Your Name</span></a>
  <div class="nav-links">
    <a href="#about">About</a>
    <a href="#skills">Skills</a>
    <a href="#projects">Projects</a>
    <a href="#contact">Contact</a>
  </div>
  <button id="theme-btn" class="theme-btn">🌙 Dark</button>
</nav>

<header id="about" class="section hero">
  <div id="avatar" class="avatar">🧑‍💻</div>
  <h1>Hi, I'm <span class="my-name">Your Name</span>!</h1>
  <p id="tagline" class="tagline">Your tagline goes here</p>
  <p id="about-text" class="about-text">A few sentences about you go here.</p>
  <a href="#projects" class="btn">See my projects ⬇️</a>
</header>

<section id="skills" class="section">
  <h2>🛠️ My Skills</h2>
  <ul id="skills-list" class="skills-list"></ul>
</section>

<section id="projects" class="section">
  <h2>🚀 My Projects</h2>
  <div id="project-grid" class="project-grid"></div>
</section>

<section id="contact" class="section">
  <h2>📬 Say Hello</h2>
  <form id="contact-form" class="contact-form" novalidate>
    <label for="name-input">Your name</label>
    <input id="name-input" type="text" maxlength="40" autocomplete="off">
    <p id="name-error" class="error"></p>

    <label for="email-input">Your email</label>
    <input id="email-input" type="email" maxlength="80" autocomplete="off" placeholder="sam@example.com">
    <p id="email-error" class="error"></p>

    <label for="message-input">Message</label>
    <textarea id="message-input" rows="4" maxlength="500"></textarea>
    <p id="message-error" class="error"></p>

    <button type="submit" class="btn">Send message ✉️</button>
  </form>

  <div id="thanks" class="thanks hidden">
    <p class="thanks-emoji">🎉</p>
    <p id="thanks-text" class="thanks-text">Thanks!</p>
    <p class="small">(This is a practice form, so nothing was really sent.)</p>
    <button id="again-btn" class="btn">Send another</button>
  </div>
</section>

<footer class="footer">
  Made with 💛 and JavaScript by <span class="my-name">Your Name</span> · <span id="year">2026</span>
</footer>`,
    css: `:root {
  --bg: #fdf8f3;
  --surface: #ffffff;
  --text: #1f2937;
  --muted: #6b7280;
  --accent: #ea580c;
  --accent-soft: #ffedd5;
  --border: #f3e8dc;
  --error: #dc2626;
  --shadow: 0 8px 24px rgba(31, 41, 55, 0.08);
}
body.dark {
  --bg: #0f172a;
  --surface: #1e293b;
  --text: #f1f5f9;
  --muted: #94a3b8;
  --accent: #fb923c;
  --accent-soft: #431407;
  --border: #334155;
  --error: #f87171;
  --shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
  line-height: 1.6;
  color: var(--text);
  background: var(--bg);
  transition: background 0.3s, color 0.3s;
}
.nav {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 12px 20px;
  background: var(--surface);
  border-bottom: 2px solid var(--border);
}
.logo { font-size: 1.1rem; font-weight: bold; color: var(--accent); text-decoration: none; }
.nav-links { display: flex; flex-wrap: wrap; gap: 4px; }
.nav-links a { padding: 6px 10px; color: var(--text); text-decoration: none; border-radius: 999px; }
.nav-links a:hover { background: var(--accent-soft); }
.theme-btn {
  padding: 8px 14px;
  font-size: 0.95rem;
  color: var(--text);
  background: var(--accent-soft);
  border: 2px solid var(--accent);
  border-radius: 999px;
  cursor: pointer;
}
.section { max-width: 900px; margin: 0 auto; padding: 48px 20px; scroll-margin-top: 70px; }
.hero { text-align: center; }
.avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 120px;
  height: 120px;
  margin: 0 auto 12px;
  font-size: 4rem;
  background: var(--accent-soft);
  border: 4px solid var(--accent);
  border-radius: 50%;
}
h1 { margin: 0; font-size: 2.2rem; }
h2 { margin: 0 0 20px; font-size: 1.7rem; }
.tagline { margin: 6px 0; font-weight: bold; color: var(--accent); }
.about-text { max-width: 600px; margin: 12px auto 20px; color: var(--muted); }
.btn {
  display: inline-block;
  padding: 12px 24px;
  font-size: 1rem;
  font-weight: bold;
  color: #ffffff;
  background: var(--accent);
  border: none;
  border-radius: 999px;
  text-decoration: none;
  cursor: pointer;
  transition: transform 0.15s;
}
.btn:hover { transform: translateY(-2px); }
.skills-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.skill {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  background: var(--surface);
  border: 2px solid var(--border);
  border-radius: 14px;
  box-shadow: var(--shadow);
}
.skill-emoji { font-size: 1.6rem; }
.skill-name { flex: 1; font-weight: bold; }
.stars { color: #f59e0b; letter-spacing: 1px; }
.project-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 16px; }
.card {
  padding: 20px;
  background: var(--surface);
  border: 2px solid var(--border);
  border-radius: 18px;
  box-shadow: var(--shadow);
  transition: transform 0.2s;
}
.card:hover { transform: translateY(-4px); }
.card-emoji { font-size: 2.4rem; }
.card h3 { margin: 6px 0; }
.card p { margin: 0 0 12px; color: var(--muted); }
.tags { display: flex; flex-wrap: wrap; gap: 6px; }
.tag { padding: 2px 10px; font-size: 0.8rem; color: var(--accent); background: var(--accent-soft); border-radius: 999px; }
.contact-form,
.thanks {
  max-width: 520px;
  padding: 24px;
  background: var(--surface);
  border: 2px solid var(--border);
  border-radius: 18px;
  box-shadow: var(--shadow);
}
.contact-form label { display: block; margin-top: 10px; font-weight: bold; }
.contact-form input,
.contact-form textarea {
  width: 100%;
  margin-top: 4px;
  padding: 10px 12px;
  font: inherit;
  color: var(--text);
  background: var(--bg);
  border: 2px solid var(--border);
  border-radius: 10px;
}
.contact-form .invalid { border-color: var(--error); }
.contact-form input:focus,
.contact-form textarea:focus { outline: none; border-color: var(--accent); }
.error { min-height: 1.2em; margin: 4px 0 0; font-size: 0.9rem; color: var(--error); }
.contact-form .btn { margin-top: 12px; }
.thanks { text-align: center; }
.thanks-emoji { margin: 0; font-size: 3rem; }
.thanks-text { font-size: 1.15rem; font-weight: bold; }
.small { font-size: 0.85rem; color: var(--muted); }
.hidden { display: none !important; }
.footer { padding: 24px; text-align: center; color: var(--muted); border-top: 2px solid var(--border); }
@media (max-width: 600px) {
  .nav { justify-content: center; }
  h1 { font-size: 1.8rem; }
  .section { padding: 36px 16px; }
}`,
    js: `// 🌟 My Portfolio Website

// ✏️ MAKE IT YOURS! Change these details to your own.
// Stay safe online: first name or nickname only — never your address,
// school, phone number or a photo.
const profile = {
  name: "Your Name",
  emoji: "🧑‍💻",
  tagline: "Young coder · puzzle fan · future game designer",
  about: "Hi! I am learning JavaScript and I love building games and apps that people can actually use. When I am not coding, you will find me playing football, drawing comics or reading about space."
};

// ✏️ Your skills: level is from 0 to 5 stars
const skills = [
  { emoji: "🟨", name: "JavaScript", level: 4 },
  { emoji: "🧱", name: "HTML", level: 4 },
  { emoji: "🎨", name: "CSS", level: 3 },
  { emoji: "🧩", name: "Problem solving", level: 4 },
  { emoji: "🎮", name: "Game design", level: 3 },
  { emoji: "🤝", name: "Teamwork", level: 5 }
];

// ✏️ Your projects: add a card for everything you are proud of
const projects = [
  { emoji: "📝", title: "To-Do List", description: "Add, tick off and delete tasks — and they are still there after a refresh.", tags: ["DOM", "localStorage", "JSON"] },
  { emoji: "🧠", title: "Brain Blast Quiz", description: "A multiple-choice quiz with instant feedback, a progress bar and fair shuffling.", tags: ["arrays", "events"] },
  { emoji: "🌦️", title: "Weather Finder", description: "Type any city and see its live weather from a real API.", tags: ["fetch", "async/await"] },
  { emoji: "🎲", title: "Number Guessing Game", description: "Guess the secret number with hot-and-cold hints and a score.", tags: ["Math.random", "if/else"] }
];

// ---------- Grab the elements ----------
const avatar = document.getElementById("avatar");
const tagline = document.getElementById("tagline");
const aboutText = document.getElementById("about-text");
const skillsList = document.getElementById("skills-list");
const projectGrid = document.getElementById("project-grid");
const themeBtn = document.getElementById("theme-btn");
const contactForm = document.getElementById("contact-form");
const nameInput = document.getElementById("name-input");
const emailInput = document.getElementById("email-input");
const messageInput = document.getElementById("message-input");
const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const messageError = document.getElementById("message-error");
const thanks = document.getElementById("thanks");
const thanksText = document.getElementById("thanks-text");
const againBtn = document.getElementById("again-btn");
const yearSpan = document.getElementById("year");

// ---------- 1. Fill in the profile ----------
function fillProfile() {
  // every element with the class "my-name" gets the name
  document.querySelectorAll(".my-name").forEach((element) => {
    element.textContent = profile.name;
  });
  avatar.textContent = profile.emoji;
  tagline.textContent = profile.tagline;
  aboutText.textContent = profile.about;
  document.title = \`\${profile.name} — Portfolio\`;
}

// ---------- 2. Helper + skills ----------
function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

function makeStars(level) {
  // keep the level between 0 and 5 — repeat() crashes on negative numbers
  const stars = Math.max(0, Math.min(5, Math.round(level)));
  return "★".repeat(stars) + "☆".repeat(5 - stars);
}

function renderSkills() {
  skillsList.innerHTML = "";
  skills.forEach((skill) => {
    const item = makeElement("li", "skill", "");
    item.appendChild(makeElement("span", "skill-emoji", skill.emoji));
    item.appendChild(makeElement("span", "skill-name", skill.name));

    const stars = makeElement("span", "stars", makeStars(skill.level));
    stars.title = \`\${skill.name}: level \${skill.level} out of 5\`;
    item.appendChild(stars);

    skillsList.appendChild(item);
  });
}

// ---------- 3. Project cards ----------
function createProjectCard(project) {
  const card = makeElement("article", "card", "");
  card.appendChild(makeElement("div", "card-emoji", project.emoji));
  card.appendChild(makeElement("h3", "", project.title));
  card.appendChild(makeElement("p", "", project.description));

  const tags = makeElement("div", "tags", "");
  project.tags.forEach((tag) => {
    tags.appendChild(makeElement("span", "tag", tag));
  });
  card.appendChild(tags);
  return card;
}

function renderProjects() {
  projectGrid.innerHTML = "";
  projects.forEach((project) => {
    projectGrid.appendChild(createProjectCard(project));
  });
}

// ---------- 4. Themes ----------
const THEME_KEY = "portfolio-theme";

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark", isDark);
  // the button shows what clicking will switch TO
  if (isDark) {
    themeBtn.textContent = "☀️ Light";
  } else {
    themeBtn.textContent = "🌙 Dark";
  }
}

// ---------- 5. Theme button (remembered in localStorage) ----------
themeBtn.addEventListener("click", () => {
  let newTheme = "dark";
  if (document.body.classList.contains("dark")) {
    newTheme = "light";
  }
  applyTheme(newTheme);
  localStorage.setItem(THEME_KEY, newTheme);
});

// ---------- 6. Smooth scrolling ----------
document.querySelectorAll("a[href^='#']").forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// ---------- 7. The contact form ----------
contactForm.addEventListener("submit", (event) => {
  event.preventDefault(); // no real sending, no page reload
  if (!validateForm()) {
    return; // the error messages are already showing
  }
  showThanks(nameInput.value.trim());
});

// ---------- 8. Validation ----------
function showError(errorElement, input, text) {
  errorElement.textContent = text;
  input.classList.toggle("invalid", text !== "");
}

function looksLikeEmail(text) {
  const at = text.indexOf("@");
  const dot = text.lastIndexOf(".");
  // something before @, a dot after it (not straight after), something after the dot, no spaces
  return at > 0 && dot > at + 1 && dot < text.length - 1 && !text.includes(" ");
}

function validateForm() {
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();
  let allGood = true;

  if (name === "") {
    showError(nameError, nameInput, "Please tell me your name.");
    allGood = false;
  } else {
    showError(nameError, nameInput, "");
  }

  if (email === "") {
    showError(emailError, emailInput, "Please add your email so I can reply.");
    allGood = false;
  } else if (!looksLikeEmail(email)) {
    showError(emailError, emailInput, "That email does not look right. It should look like sam@example.com");
    allGood = false;
  } else {
    showError(emailError, emailInput, "");
  }

  if (message.length < 10) {
    showError(messageError, messageInput, \`Please write at least 10 characters (you have \${message.length}).\`);
    allGood = false;
  } else {
    showError(messageError, messageInput, "");
  }

  return allGood;
}

// ---------- 9. Thank you ----------
function showThanks(name) {
  // textContent: the visitor's name is shown as plain text, never as HTML
  thanksText.textContent = \`Thanks, \${name}! I will read your message soon.\`;
  contactForm.classList.add("hidden");
  thanks.classList.remove("hidden");
  contactForm.reset();
}

againBtn.addEventListener("click", () => {
  thanks.classList.add("hidden");
  contactForm.classList.remove("hidden");
  nameInput.focus();
});

// ---------- 10. Footer year + build the page ----------
yearSpan.textContent = new Date().getFullYear();
fillProfile();
renderSkills();
renderProjects();
applyTheme(localStorage.getItem(THEME_KEY));`,
    output: 'A warm, cream-coloured one-page website with a sticky menu. The top section shows a big 🧑‍💻 in a circle, "Hi, I\'m Your Name!", an orange tagline and an about-me paragraph. Below are six skill tiles with stars (★★★★☆), four project cards with emoji, description and little orange tags, and a contact form. Clicking a menu link glides to that section. The 🌙 Dark button turns the whole site navy-blue (the button now says ☀️ Light) and it stays dark after a refresh. Sending an empty form shows three red messages; a valid one is replaced by "🎉 Thanks, Leo! I will read your message soon." and the footer shows the current year. Changing profile.name changes the name in the menu, heading and footer at once.'
  },
  explanation: [
    {
      title: 'Data at the top, code below',
      text: 'Everything personal lives in three pieces of data at the very top: the `profile` object, the `skills` array and the `projects` array. The rest of the code just **reads** them. This is why personalising the site is so easy — and why adding a new project card means adding one object, not writing new HTML. The name appears in three places on the page, but because each one is a `.my-name` span, one loop in `fillProfile()` updates them all.',
      code: `document.querySelectorAll(".my-name").forEach((element) => {
  element.textContent = profile.name;
});`
    },
    {
      title: 'A tiny helper saves lots of typing',
      text: '`makeElement(tag, className, text)` wraps the three lines we always write (`createElement`, set the class, set `textContent`) into one call that **returns** the new element. Because the call gives back an element, it can go straight inside `appendChild(...)`. Writing small helpers like this is called **DRY** — "Don\'t Repeat Yourself". It also means every piece of text is added with `textContent`, so it is always safe.',
      code: `card.appendChild(makeElement("h3", "", project.title));`
    },
    {
      title: 'Stars with repeat() — and a clamp',
      text: '`"★".repeat(4)` makes `"★★★★"`. Filled stars plus empty stars should always total 5, so we use `level` and `5 - level`. But data can be wrong: a level of 7 would ask for `"☆".repeat(-2)`, and `repeat` **throws an error** for negative numbers, which would stop the whole script. `Math.min(5, …)` caps the number at 5 and `Math.max(0, …)` stops it going below 0. This is called **clamping**.',
      code: `const stars = Math.max(0, Math.min(5, Math.round(level)));
return "★".repeat(stars) + "☆".repeat(5 - stars);`
    },
    {
      title: 'One class switches the whole theme',
      text: 'All colours in the CSS come from variables like `var(--bg)`. `body.dark` redefines those variables, so adding the `dark` class to `<body>` changes every colour at once. `applyTheme` uses `classList.toggle("dark", isDark)` to set the class from a true/false value. The choice is saved as the text `"dark"` or `"light"`. On load, `localStorage.getItem` returns the saved text — or `null` the first time — and `applyTheme(null)` simply chooses light.',
      code: `applyTheme(localStorage.getItem(THEME_KEY));`
    },
    {
      title: 'Smooth scrolling',
      text: 'The selector `"a[href^=\'#\']"` picks every link whose `href` **starts with** `#` — the menu links, the logo and the "See my projects" button. `link.getAttribute("href")` gives text like `"#skills"`, which also works as a CSS selector for `document.querySelector`. If a matching section exists, `preventDefault()` cancels the instant jump and `scrollIntoView({ behavior: "smooth" })` glides there instead.',
      code: `const target = document.querySelector(link.getAttribute("href"));
target.scrollIntoView({ behavior: "smooth", block: "start" });`
    },
    {
      title: 'Validating the contact form',
      text: '`validateForm()` checks **all three** fields every time, so the visitor sees every problem at once rather than one at a time. Each check calls `showError` with either a message or `""` (which clears the message and the red border). The flag `allGood` starts as `true` and becomes `false` if any check fails. `looksLikeEmail` is a simple sensible check, not a perfect one: it needs characters before `@`, a dot after it with something in between and after, and no spaces.',
      code: `looksLikeEmail("sam@example.com"); // true
looksLikeEmail("sam@example");     // false — no dot after the @
looksLikeEmail("@example.com");    // false — nothing before the @`
    }
  ],
  mistakes: [
    {
      title: 'Forgetting preventDefault on the form',
      wrong: `contactForm.addEventListener("submit", () => {
  validateForm();
});`,
      right: `contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  validateForm();
});`,
      why: 'A form\'s default job is to send its data and load a new page. Without `preventDefault()` the page reloads straight away, so your error messages flash for a split second and disappear.'
    },
    {
      title: 'Saving the theme but never loading it',
      wrong: `themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem(THEME_KEY, "dark");
});`,
      right: `themeBtn.addEventListener("click", () => {
  let newTheme = "dark";
  if (document.body.classList.contains("dark")) {
    newTheme = "light";
  }
  applyTheme(newTheme);
  localStorage.setItem(THEME_KEY, newTheme);
});
applyTheme(localStorage.getItem(THEME_KEY));`,
      why: 'The wrong version always saves `"dark"`, even when switching back to light, and nothing reads the saved value when the page opens. Saving is only half the job: you must also **load and apply** it on start-up, and save the theme you actually switched to.'
    },
    {
      title: 'repeat() with a negative number',
      wrong: `return "★".repeat(level) + "☆".repeat(5 - level);
// level 7 → "☆".repeat(-2) → RangeError!`,
      right: `const stars = Math.max(0, Math.min(5, Math.round(level)));
return "★".repeat(stars) + "☆".repeat(5 - stars);`,
      why: '`repeat` throws a RangeError for negative counts, which stops the rest of your script, so the projects and the form break too. Clamp the value first.'
    },
    {
      title: 'Putting the visitor\'s name in with innerHTML',
      wrong: `thanksText.innerHTML = "Thanks, " + name + "!";`,
      right: `thanksText.textContent = \`Thanks, \${name}!\`;`,
      why: 'The name was typed by a visitor. With `innerHTML`, typing HTML tags into the name box would turn into real page elements. `textContent` always shows exactly what was typed.'
    }
  ],
  teacher: {
    overview: 'This project is about **ownership and pride**: it is the page they will show family and friends. Technically it pulls together data-driven DOM building (arrays of objects → cards), CSS variables + classList for theming, localStorage for preferences, and form validation. Also use it to teach **online safety**: first names or nicknames only, no address, school, phone number or photos, and an adult\'s permission before anything is ever published. The contact form deliberately sends nothing. Plan 2 sessions: build + personalise; then theme, scrolling and the form.',
    script: [
      'Start screen-free: each student writes on paper three sentences about themselves, three skills with a 1–5 rating, and the three projects from this course they are proudest of. Say: "This is your data. Today we turn data into a website."',
      'Online safety talk (5 minutes): ask "What should never go on a public website?" (full name, address, school, phone, photos). Agree on a first name or nickname for the page.',
      'Open the starter. Show that the page says "Your Name" everywhere. Build `fillProfile` (Step 1) together and let them change `profile.name` — the "wow" is seeing three places change at once.',
      'Build the `makeElement` helper and skills (Step 2). In the console, test `makeStars(3)`, `makeStars(0)` and `makeStars(8)`. Ask why we clamp.',
      'Let them build the project cards (Step 3) mostly alone, using the skills code as a model. Then ask them to add a fourth project object and watch a card appear.',
      'Theme: in DevTools, add the `dark` class to `<body>` by hand before writing any JavaScript. Ask: "Why did everything change?" (CSS variables.) Then write Steps 4–5 and test with a refresh.',
      'Form: let them submit an empty form first and see the page reload (without preventDefault), then add it. Write the validation together, testing tricky emails in the console.',
      'Finish with a "gallery walk": each student presents their portfolio for one minute. Then the mini quiz.'
    ],
    questionsToAsk: [
      'Why does changing `profile.name` change the name in three places? (They are all `.my-name` spans, and `fillProfile` loops over all of them.)',
      'How does adding one class to `<body>` change every colour? (The CSS uses variables, and `body.dark` gives those variables new values.)',
      'What does `localStorage.getItem("portfolio-theme")` give the very first time, and why is that fine? (`null` — `applyTheme(null)` just picks light.)',
      'Why do we check all three form fields instead of stopping at the first problem? (So the visitor can see and fix every mistake at once.)',
      'Is `looksLikeEmail` a perfect email checker? (No — it is a sensible basic check; it cannot know if the address really exists.)'
    ],
    watchFor: [
      'Personal information creeping in (surname, school name, photos). Gently redirect to a nickname and emoji.',
      'Hard-coding cards in the HTML instead of adding objects to the array.',
      'Saving the theme but forgetting to apply it on load, or always saving `"dark"`.',
      'Forgetting `event.preventDefault()` and thinking validation "doesn\'t work" because the page reloads.',
      'Spending the whole session on colours and emoji — great for ownership, but set a timer and come back to the JavaScript.'
    ],
    explorerTips: 'Give the milestone first: profile + skills + project cards. Let them spend time personalising the data — choosing emoji and writing descriptions is real motivation. Provide the `makeElement` helper and `makeStars` ready-made, and act out "one class changes all colours" by holding up a "dark" label and swapping every colour card on the table. Add the theme toggle next; the contact form can be a separate session.',
    challengerTips: 'Ask them to write the validation from the requirements alone. Then stretch: add tag filter buttons for the projects, highlight the menu link for the section currently on screen, or add a typing animation for the tagline with `setInterval`. Discuss why real sites check form data on the **server** too (anyone can bypass browser JavaScript).'
  },
  explorer: {
    note: '**Milestone version:** personalise the `profile`, `skills` and `projects` data, and get Steps 1–3 working so your name, skills and project cards appear. That is already a real portfolio! Then add the theme toggle (Steps 4–5) as level 2, and the smooth scrolling and contact form as level 3.'
  },
  challenger: {
    note: '**Stretch feature — filter projects by tag:** collect every tag from all the projects into one array with no repeats (loop through and only `push` tags that are not already `includes`d). Make a button for each tag, plus an "All" button. Clicking a tag shows only the projects whose `tags` include it, using `filter()` and then rendering the result. Highlight the chosen button.'
  },
  extensions: [
    'Add a typing animation that types out your tagline one letter at a time with `setInterval`.',
    'Highlight the menu link for the section that is currently on screen as you scroll.',
    'Add a "Back to top ⬆️" button that only appears after you have scrolled down.',
    'Save a draft of the contact message in localStorage as the visitor types, so it survives a refresh.',
    'Add a "Fun facts" section generated from an array, with a 🔀 button that shows a random fact.',
    'Give each project card a "Show more" button that reveals extra details about how you built it.'
  ],
  quiz: [
    {
      q: 'What does this return?',
      code: `"★".repeat(3) + "☆".repeat(2)`,
      options: ['"★☆★☆★"', '"★★★★★"', '"☆☆★★★"', '"★★★☆☆"'],
      answer: 3,
      hint: '`repeat` makes several copies of a string in a row.',
      explain: 'Three filled stars followed by two empty ones: `"★★★☆☆"` — a 3-out-of-5 rating.'
    },
    {
      q: 'Why do we call `event.preventDefault()` in the form\'s submit listener?',
      options: ['To stop the browser sending the form and reloading the page', 'To clear all the input boxes', 'To check the email address', 'To make the page scroll smoothly'],
      answer: 0,
      hint: 'What does a form normally do when you submit it?',
      explain: 'By default a form sends its data and loads a new page. `preventDefault()` cancels that so our JavaScript can validate and show the thank-you message.'
    },
    {
      q: 'What does this print?',
      code: `function looksLikeEmail(text) {
  const at = text.indexOf("@");
  const dot = text.lastIndexOf(".");
  return at > 0 && dot > at + 1 && dot < text.length - 1 && !text.includes(" ");
}
console.log(looksLikeEmail("sam@example"));`,
      options: ['true', 'false', 'sam', 'An error'],
      answer: 1,
      hint: 'Is there a dot anywhere in the text? What does `lastIndexOf` give if there is not?',
      explain: 'There is no dot, so `lastIndexOf(".")` is -1, which is not greater than `at + 1`. One false part makes the whole `&&` false.'
    },
    {
      q: 'The CSS says `body.dark { --bg: #0f172a; }` and the page uses `background: var(--bg);`. What happens when JavaScript adds the class `dark` to `<body>`?',
      options: ['Nothing, CSS variables cannot change', 'Only the body text turns dark', 'Everything using `var(--bg)` switches to the dark colour', 'The page reloads in dark mode'],
      answer: 2,
      hint: 'The variable gets a new value while `body` has the class.',
      explain: 'While `<body>` has the `dark` class, `--bg` means `#0f172a`, so every rule using `var(--bg)` updates instantly. One class change re-colours the whole site.'
    },
    {
      q: 'Why does the thank-you message use `textContent` to show the visitor\'s name?',
      options: ['It makes the text bigger', 'So anything the visitor typed is shown as plain text and never turned into HTML', 'Because innerHTML does not work on paragraphs', 'So the name is saved in localStorage'],
      answer: 1,
      hint: 'Who typed the name — you or a stranger?',
      explain: 'Visitor input cannot be trusted. `textContent` displays it exactly as typed, so HTML tags in a name stay harmless text.'
    }
  ],
  flashcards: [
    { front: 'What is a CSS variable?', back: 'A named value like `--bg: #fdf8f3;` used with `var(--bg)`. Changing it (e.g. in `body.dark`) updates every place it is used.' },
    { front: 'What does `"a[href^=\'#\']"` select?', back: 'Every link whose href starts with `#` — links to sections on the same page.' },
    { front: 'What is clamping?', back: 'Keeping a number inside a range, e.g. `Math.max(0, Math.min(5, n))` keeps n between 0 and 5.' },
    { front: 'Online safety rule for your portfolio', back: 'First name or nickname only — no address, school, phone number or photos, and ask an adult before publishing.' }
  ],
  summary: [
    'Personal details live in **data** (`profile`, `skills`, `projects`), and the page is built from it with `createElement` and `textContent`.',
    'A small helper like `makeElement` keeps code short and safe (DRY: Don\'t Repeat Yourself).',
    '**CSS variables** + one `dark` class on `<body>` switch the whole theme; localStorage remembers the choice.',
    '`scrollIntoView({ behavior: "smooth" })` and `preventDefault()` turn menu jumps into smooth glides.',
    'Forms need `preventDefault()`, checks on **every** field, clear error messages, and `textContent` for anything a visitor typed.'
  ]
});
