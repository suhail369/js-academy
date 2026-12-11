JSA.project({
  id: 'l10-7',
  title: 'To-Do List App',
  emoji: '📝',
  difficulty: 'Intermediate',
  story: 'Homework, football practice, feeding the cat, finishing that level in your game… it is a lot to remember! Your mission: build a to-do list app that never forgets. Tasks can be added, ticked off, filtered and deleted — and they are still there tomorrow, even after you close the page.',
  objective: 'Build a complete to-do list web app. You can add tasks with a button or the Enter key, tick them off, delete them, filter them (All / Active / Done), clear finished ones and see how many are left. Everything is saved in localStorage as JSON, so the list survives a refresh. It practises arrays of objects, DOM building, events, filter(), JSON, localStorage and try/catch.',
  concepts: ['arrays of objects', 'createElement and textContent', 'event listeners (click, keydown, change)', 'filter()', 'classList.toggle()', 'JSON.stringify / JSON.parse', 'localStorage', 'try/catch'],
  requirements: [
    'Typing a task and clicking **Add** — or pressing **Enter** — adds it to the list and empties the input box.',
    'An empty task (or one that is only spaces) is **not** added; a friendly warning appears instead.',
    'Ticking a task\'s checkbox marks it as done (crossed out, using a `done` class); unticking makes it active again.',
    'Each task has a 🗑️ button that deletes it.',
    'A counter shows how many tasks are left to do, with the right word ("1 task left", "3 tasks left").',
    'The **All / Active / Done** buttons filter which tasks are shown, and the chosen one is highlighted.',
    '**Clear completed** removes every ticked task at once (and is greyed out when there is nothing to clear).',
    'Tasks are saved to localStorage as JSON and are restored when the page loads again. Broken saved data must not crash the app.'
  ],
  steps: [
    {
      title: 'Step 1 — Meet the page and grab the elements',
      text: 'The starter already has all the HTML and CSS. Open the HTML and find the **ids**: the input box (`task-input`), the Add button, the message line, the list (`task-list`), the empty-list message, the counter and the Clear button. Grab each one with `document.getElementById()` and keep it in a `const`. The three filter buttons share the class `filter-btn`, so grab them all at once with `document.querySelectorAll()` — that gives you a list you can loop over with `forEach`.',
      code: `const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const message = document.getElementById("message");
const taskList = document.getElementById("task-list");
const emptyMessage = document.getElementById("empty-message");
const counter = document.getElementById("counter");
const clearBtn = document.getElementById("clear-btn");
const filterButtons = document.querySelectorAll(".filter-btn");`
    },
    {
      title: 'Step 2 — Plan the data (the app\'s "state")',
      text: 'Before drawing anything, decide how the app **remembers** things. Every task is an **object** with three properties: an `id` (a unique number so we can find it later), its `text`, and `done` (true or false). All the tasks live in one array. We also remember which filter button is chosen. Together, these variables are called the app\'s **state** — everything you see on screen will be drawn from them.',
      code: `const STORAGE_KEY = "todo-tasks";
let tasks = [];            // e.g. [{ id: 1718000000000, text: "Feed the cat", done: false }]
let currentFilter = "all"; // "all", "active" or "done"`
    },
    {
      title: 'Step 3 — Save and load with JSON',
      text: 'localStorage can only store **text**. So to save, turn the array into JSON text with `JSON.stringify()`. To load, read the text and turn it back into an array with `JSON.parse()`. If someone (or a bug) saved broken text, `JSON.parse` throws an error — so wrap the loading in `try/catch` and simply start with an empty list if it fails. We also check that what we got really is an array and keep only items that have some text.',
      code: `function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === null) {
      return; // nothing saved yet
    }
    const parsed = JSON.parse(saved);
    if (Array.isArray(parsed)) {
      tasks = parsed.filter((task) => task && typeof task.text === "string");
    }
  } catch (error) {
    console.warn("Saved tasks were broken, so we start fresh.", error);
    tasks = [];
  }
}`
    },
    {
      title: 'Step 4 — Build the HTML for ONE task',
      text: 'Write a function that takes one task object and **returns** a brand-new `<li>` for it. Inside: a `<label>` holding a checkbox and a `<span>` with the text, then a 🗑️ delete button. Put the task\'s words in with `textContent` — never `innerHTML` — so that whatever the user types is shown as plain text and can never be treated as HTML. `li.classList.toggle("done", task.done)` adds the `done` class when `task.done` is true and removes it when it is false.',
      code: `function createTaskElement(task) {
  const li = document.createElement("li");
  li.className = "task";
  li.classList.toggle("done", task.done);

  const label = document.createElement("label");
  label.className = "task-label";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "task-check";
  checkbox.checked = task.done;

  const text = document.createElement("span");
  text.className = "task-text";
  text.textContent = task.text;

  label.appendChild(checkbox);
  label.appendChild(text);
  li.appendChild(label);
  return li;
}`
    },
    {
      title: 'Step 5 — render(): draw the list from the data',
      text: 'This is the most important idea in the whole project. We never "patch" the page by hand. Instead, whenever the data changes, we call `render()`, which **wipes the list and redraws it** from the `tasks` array. Setting `innerHTML = ""` is fine here because we are only emptying the list, not inserting user text. Start simple: draw every task. You will add filtering in Step 9.',
      code: `function render() {
  taskList.innerHTML = ""; // empty the list
  tasks.forEach((task) => {
    taskList.appendChild(createTaskElement(task));
  });
}`
    },
    {
      title: 'Step 6 — Add tasks (button AND Enter key)',
      text: 'Read the input, then use `.trim()` to cut off spaces at both ends. If what is left is an empty string, show a warning in the message line and **stop** with `return` — this is called a **guard**. Otherwise push a new task object, empty the input, save and render. `Date.now()` gives the number of milliseconds since 1970 — a different number every time you click, which makes a handy unique id. Then connect it up: a `click` listener on the button, and a `keydown` listener on the input that checks `event.key === "Enter"`.',
      code: `function addTask() {
  const text = taskInput.value.trim();
  if (text === "") {
    message.textContent = "✋ Type a task first!";
    taskInput.focus();
    return;
  }
  tasks.push({ id: Date.now(), text: text, done: false });
  taskInput.value = "";
  message.textContent = "";
  saveTasks();
  render();
}

addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addTask();
  }
});`
    },
    {
      title: 'Step 7 — Tick and delete',
      text: 'To **tick**, find the task with the matching id and flip its `done` value with `!` (not). To **delete**, use `filter()` to keep every task *except* the one with that id. After either change: save, then render. Finally, go back to `createTaskElement` and attach the listeners: the checkbox\'s `change` event calls `toggleTask(task.id)`, and the delete button\'s `click` calls `deleteTask(task.id)`. Each arrow function "remembers" which task it belongs to.',
      code: `function toggleTask(id) {
  for (const task of tasks) {
    if (task.id === id) {
      task.done = !task.done;
    }
  }
  saveTasks();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();
  render();
}

// inside createTaskElement:
checkbox.addEventListener("change", () => toggleTask(task.id));
deleteBtn.addEventListener("click", () => deleteTask(task.id));`
    },
    {
      title: 'Step 8 — Count the tasks left',
      text: 'Tasks that are not done are the ones left. `filter()` them and read `.length`. Use an `if` to choose "task" or "tasks" so the sentence always sounds right. While you are here, disable the Clear button when no tasks are done (done = total minus left). Call `updateCounter()` at the end of `render()` so it is always up to date.',
      code: `function updateCounter() {
  const left = tasks.filter((task) => !task.done).length;
  let word = "tasks";
  if (left === 1) {
    word = "task";
  }
  counter.textContent = \`\${left} \${word} left\`;
  clearBtn.disabled = tasks.length - left === 0;
}`
    },
    {
      title: 'Step 9 — Filters: All / Active / Done',
      text: 'Each filter button has a **data attribute** in the HTML, like `data-filter="active"`. You can read it in JavaScript with `button.dataset.filter`. When a button is clicked, store its filter in `currentFilter` and render. Write `getVisibleTasks()` to return only the tasks that match the filter, and make `render()` loop over **those** instead of all tasks. Also highlight the chosen button with `classList.toggle("active", …)`.',
      code: `function getVisibleTasks() {
  if (currentFilter === "active") {
    return tasks.filter((task) => !task.done);
  }
  if (currentFilter === "done") {
    return tasks.filter((task) => task.done);
  }
  return tasks;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    render();
  });
});`
    },
    {
      title: 'Step 10 — Clear completed and friendly empty messages',
      text: '"Clear completed" is one line with `filter()`: keep only the tasks that are **not** done. Then save and render. In `render()`, if there are no visible tasks, show the empty message — and pick words that fit: no tasks at all, nothing active ("All done!") or nothing ticked yet. Bonus: if the user adds a task while the **Done** filter is on, switch back to **All** so they can see their new task.',
      code: `clearBtn.addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.done);
  saveTasks();
  render();
});`
    },
    {
      title: 'Step 11 — Start the app and test everything',
      text: 'At the very bottom of your code, call `loadTasks()` and then `render()`. Now test like a real developer:\n- Add three tasks, using the button for one and Enter for the others.\n- Try adding nothing, and then only spaces.\n- Tick one, untick it, tick it again. Check the counter each time.\n- Try every filter. Clear completed.\n- **Refresh the page** — your tasks should come back exactly as you left them.\n- Type a sneaky task like `<b>hi</b>` — it should appear as plain text, not bold.',
      code: `loadTasks();
render();`
    }
  ],
  starter: {
    html: `<main class="app">
  <h1>📝 My To-Do List</h1>

  <div class="add-row">
    <input id="task-input" type="text" placeholder="What do you need to do?" maxlength="80" autocomplete="off">
    <button id="add-btn">Add</button>
  </div>
  <p id="message" class="message"></p>

  <div class="filters">
    <button class="filter-btn active" data-filter="all">All</button>
    <button class="filter-btn" data-filter="active">Active</button>
    <button class="filter-btn" data-filter="done">Done</button>
  </div>

  <ul id="task-list" class="task-list"></ul>
  <p id="empty-message" class="empty">No tasks yet. Add one above! 🎉</p>

  <footer class="footer">
    <span id="counter">0 tasks left</span>
    <button id="clear-btn" class="link-btn">Clear completed</button>
  </footer>
</main>`,
    css: `* { box-sizing: border-box; }
body {
  margin: 0;
  min-height: 100vh;
  padding: 32px 16px;
  font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
  color: #1f2937;
  background: linear-gradient(135deg, #a7f3d0, #93c5fd);
  display: flex;
  justify-content: center;
  align-items: flex-start;
}
.app {
  width: 100%;
  max-width: 480px;
  padding: 24px;
  background: #ffffff;
  border-radius: 20px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
}
h1 { margin: 0 0 16px; text-align: center; font-size: 1.8rem; }
.add-row { display: flex; gap: 8px; }
#task-input {
  flex: 1;
  min-width: 0;
  padding: 12px 14px;
  font-size: 1rem;
  border: 2px solid #d1d5db;
  border-radius: 12px;
  outline: none;
}
#task-input:focus { border-color: #6366f1; }
#add-btn {
  padding: 12px 18px;
  font-size: 1rem;
  font-weight: bold;
  color: #ffffff;
  background: #6366f1;
  border: none;
  border-radius: 12px;
  cursor: pointer;
}
#add-btn:hover { background: #4f46e5; }
.message { min-height: 1.3em; margin: 8px 0; color: #dc2626; font-weight: bold; }
.filters { display: flex; gap: 8px; margin-bottom: 12px; }
.filter-btn {
  flex: 1;
  padding: 8px;
  font-size: 0.95rem;
  background: #f3f4f6;
  border: 2px solid transparent;
  border-radius: 999px;
  cursor: pointer;
}
.filter-btn:hover { background: #e5e7eb; }
.filter-btn.active { background: #e0e7ff; border-color: #6366f1; color: #3730a3; font-weight: bold; }
.task-list { list-style: none; margin: 0; padding: 0; }
.task {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 12px;
  margin-bottom: 8px;
  background: #f9fafb;
  border-left: 5px solid #6366f1;
  border-radius: 12px;
}
.task.done { border-left-color: #10b981; opacity: 0.75; }
.task.done .task-text { text-decoration: line-through; color: #6b7280; }
.task-label { display: flex; align-items: center; gap: 10px; flex: 1; min-width: 0; cursor: pointer; }
.task-check { width: 20px; height: 20px; flex-shrink: 0; accent-color: #10b981; cursor: pointer; }
.task-text { word-break: break-word; }
.delete-btn { padding: 4px 6px; font-size: 1.2rem; background: none; border: none; border-radius: 8px; cursor: pointer; }
.delete-btn:hover { background: #fee2e2; }
.empty { margin: 16px 0; text-align: center; color: #6b7280; }
.footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 2px dashed #e5e7eb;
  font-size: 0.95rem;
}
.link-btn { font-size: 0.95rem; color: #dc2626; background: none; border: none; text-decoration: underline; cursor: pointer; }
.link-btn:disabled { color: #9ca3af; text-decoration: none; cursor: not-allowed; }`,
    js: `// 📝 To-Do List App — starter
// Each TODO number matches a step in the lesson. Work through them in order!

// TODO 1: Grab the page elements with document.getElementById():
//   task-input, add-btn, message, task-list, empty-message, counter, clear-btn
// ...and ALL the filter buttons with document.querySelectorAll(".filter-btn")


// TODO 2: Create the app's data (its "state"):
//   const STORAGE_KEY = "todo-tasks";
//   let tasks = [];            // each task: { id: 1, text: "Feed the cat", done: false }
//   let currentFilter = "all"; // "all", "active" or "done"


// TODO 3: Save and load the tasks
function saveTasks() {
  // Turn the tasks array into JSON text and store it in localStorage
}

function loadTasks() {
  // Read the text from localStorage and JSON.parse it back into an array.
  // Use try/catch in case the saved text is broken!
}

// TODO 4: Build and return the <li> for ONE task
function createTaskElement(task) {
  // checkbox + text (use textContent!) + delete button
}

// TODO 5: Draw the list from the tasks array
function render() {
  // 1. empty the list   2. add an <li> for each task   3. update the counter
}

// TODO 6: Add a task — with a guard for empty input
function addTask() {
  // read the input, trim() it, stop if it is "", otherwise push a new task object
}
// ...then make the Add button AND the Enter key call addTask()


// TODO 7: Tick (toggle done) and delete
function toggleTask(id) {
  // flip done for the task with this id, then save and render
}

function deleteTask(id) {
  // keep every task except this one (filter), then save and render
}

// TODO 8: Show how many tasks are left ("1 task left" / "3 tasks left")
function updateCounter() {
}

// TODO 9: Filters — return only the tasks the chosen filter should show
function getVisibleTasks() {
  return [];
}
// ...then give each filter button a click listener (button.dataset.filter)


// TODO 10: "Clear completed" button + friendly empty-list messages


// TODO 11: Start the app — load the saved tasks, then render()
`
  },
  hints: [
    'Build it in small pieces and test after each one. Get adding working (Steps 4–6) before you think about saving or filters.',
    'If nothing appears when you click Add, open the console. A red error message usually tells you the exact line — often a misspelt id or a missing `render()` call.',
    'Every function that changes `tasks` must finish with the same two lines: `saveTasks();` and `render();`. If something is not remembered after a refresh, look for a missing `saveTasks()`.',
    'To see what is really saved, type `localStorage.getItem("todo-tasks")` in the console. You should see JSON text starting with `[`.',
    'If ticking does not work, check that you used `task.id` (the number) when calling `toggleTask`, and `===` when comparing ids.',
    'Filters not working? Log `button.dataset.filter` inside the click listener to check you get `"all"`, `"active"` or `"done"`.'
  ],
  solution: {
    html: `<main class="app">
  <h1>📝 My To-Do List</h1>

  <div class="add-row">
    <input id="task-input" type="text" placeholder="What do you need to do?" maxlength="80" autocomplete="off">
    <button id="add-btn">Add</button>
  </div>
  <p id="message" class="message"></p>

  <div class="filters">
    <button class="filter-btn active" data-filter="all">All</button>
    <button class="filter-btn" data-filter="active">Active</button>
    <button class="filter-btn" data-filter="done">Done</button>
  </div>

  <ul id="task-list" class="task-list"></ul>
  <p id="empty-message" class="empty">No tasks yet. Add one above! 🎉</p>

  <footer class="footer">
    <span id="counter">0 tasks left</span>
    <button id="clear-btn" class="link-btn">Clear completed</button>
  </footer>
</main>`,
    css: `* { box-sizing: border-box; }
body {
  margin: 0;
  min-height: 100vh;
  padding: 32px 16px;
  font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
  color: #1f2937;
  background: linear-gradient(135deg, #a7f3d0, #93c5fd);
  display: flex;
  justify-content: center;
  align-items: flex-start;
}
.app {
  width: 100%;
  max-width: 480px;
  padding: 24px;
  background: #ffffff;
  border-radius: 20px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
}
h1 { margin: 0 0 16px; text-align: center; font-size: 1.8rem; }
.add-row { display: flex; gap: 8px; }
#task-input {
  flex: 1;
  min-width: 0;
  padding: 12px 14px;
  font-size: 1rem;
  border: 2px solid #d1d5db;
  border-radius: 12px;
  outline: none;
}
#task-input:focus { border-color: #6366f1; }
#add-btn {
  padding: 12px 18px;
  font-size: 1rem;
  font-weight: bold;
  color: #ffffff;
  background: #6366f1;
  border: none;
  border-radius: 12px;
  cursor: pointer;
}
#add-btn:hover { background: #4f46e5; }
.message { min-height: 1.3em; margin: 8px 0; color: #dc2626; font-weight: bold; }
.filters { display: flex; gap: 8px; margin-bottom: 12px; }
.filter-btn {
  flex: 1;
  padding: 8px;
  font-size: 0.95rem;
  background: #f3f4f6;
  border: 2px solid transparent;
  border-radius: 999px;
  cursor: pointer;
}
.filter-btn:hover { background: #e5e7eb; }
.filter-btn.active { background: #e0e7ff; border-color: #6366f1; color: #3730a3; font-weight: bold; }
.task-list { list-style: none; margin: 0; padding: 0; }
.task {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 12px;
  margin-bottom: 8px;
  background: #f9fafb;
  border-left: 5px solid #6366f1;
  border-radius: 12px;
}
.task.done { border-left-color: #10b981; opacity: 0.75; }
.task.done .task-text { text-decoration: line-through; color: #6b7280; }
.task-label { display: flex; align-items: center; gap: 10px; flex: 1; min-width: 0; cursor: pointer; }
.task-check { width: 20px; height: 20px; flex-shrink: 0; accent-color: #10b981; cursor: pointer; }
.task-text { word-break: break-word; }
.delete-btn { padding: 4px 6px; font-size: 1.2rem; background: none; border: none; border-radius: 8px; cursor: pointer; }
.delete-btn:hover { background: #fee2e2; }
.empty { margin: 16px 0; text-align: center; color: #6b7280; }
.footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 2px dashed #e5e7eb;
  font-size: 0.95rem;
}
.link-btn { font-size: 0.95rem; color: #dc2626; background: none; border: none; text-decoration: underline; cursor: pointer; }
.link-btn:disabled { color: #9ca3af; text-decoration: none; cursor: not-allowed; }`,
    js: `// 📝 To-Do List App

// ---------- 1. Grab the page elements ----------
const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const message = document.getElementById("message");
const taskList = document.getElementById("task-list");
const emptyMessage = document.getElementById("empty-message");
const counter = document.getElementById("counter");
const clearBtn = document.getElementById("clear-btn");
const filterButtons = document.querySelectorAll(".filter-btn");

// ---------- 2. The app's data (state) ----------
const STORAGE_KEY = "todo-tasks";
let tasks = [];            // each task: { id, text, done }
let currentFilter = "all"; // "all", "active" or "done"

// ---------- 3. Saving and loading ----------
function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === null) {
      return; // nothing saved yet — start with an empty list
    }
    const parsed = JSON.parse(saved);
    if (Array.isArray(parsed)) {
      // keep only things that really look like tasks
      tasks = parsed.filter((task) => task && typeof task.text === "string");
    }
  } catch (error) {
    console.warn("Saved tasks were broken, so we start fresh.", error);
    tasks = [];
  }
}

// ---------- 4. Build the <li> for one task ----------
function createTaskElement(task) {
  const li = document.createElement("li");
  li.className = "task";
  li.classList.toggle("done", task.done === true);

  const label = document.createElement("label");
  label.className = "task-label";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "task-check";
  checkbox.checked = task.done === true;
  checkbox.addEventListener("change", () => toggleTask(task.id));

  const text = document.createElement("span");
  text.className = "task-text";
  text.textContent = task.text; // textContent keeps the user's words as plain text

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.textContent = "🗑️";
  deleteBtn.setAttribute("aria-label", "Delete task");
  deleteBtn.addEventListener("click", () => deleteTask(task.id));

  label.appendChild(checkbox);
  label.appendChild(text);
  li.appendChild(label);
  li.appendChild(deleteBtn);
  return li;
}

// ---------- 5. Draw everything from the data ----------
function render() {
  taskList.innerHTML = ""; // empty the list (safe: no user text here)

  const visible = getVisibleTasks();
  visible.forEach((task) => {
    taskList.appendChild(createTaskElement(task));
  });

  showEmptyMessage(visible.length);

  // highlight the chosen filter button
  filterButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === currentFilter);
  });

  updateCounter();
}

// ---------- 6. Adding a task ----------
function addTask() {
  const text = taskInput.value.trim();
  if (text === "") {
    message.textContent = "✋ Type a task first!";
    taskInput.focus();
    return; // the guard: stop here, add nothing
  }

  tasks.push({ id: Date.now(), text: text, done: false });
  taskInput.value = "";
  message.textContent = "";
  taskInput.focus();

  // a new task is never done, so make sure the user can see it
  if (currentFilter === "done") {
    currentFilter = "all";
  }

  saveTasks();
  render();
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addTask();
  }
});

// hide the warning as soon as the user starts typing
taskInput.addEventListener("input", () => {
  message.textContent = "";
});

// ---------- 7. Ticking and deleting ----------
function toggleTask(id) {
  for (const task of tasks) {
    if (task.id === id) {
      task.done = !task.done;
    }
  }
  saveTasks();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();
  render();
}

// ---------- 8. The counter ----------
function updateCounter() {
  const left = tasks.filter((task) => !task.done).length;
  let word = "tasks";
  if (left === 1) {
    word = "task";
  }
  counter.textContent = \`\${left} \${word} left\`;

  // nothing ticked? then there is nothing to clear
  const doneCount = tasks.length - left;
  clearBtn.disabled = doneCount === 0;
}

// ---------- 9. Filters ----------
function getVisibleTasks() {
  if (currentFilter === "active") {
    return tasks.filter((task) => !task.done);
  }
  if (currentFilter === "done") {
    return tasks.filter((task) => task.done);
  }
  return tasks; // "all"
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    render();
  });
});

// ---------- 10. Clear completed + empty messages ----------
clearBtn.addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.done);
  saveTasks();
  render();
});

function showEmptyMessage(visibleCount) {
  if (visibleCount > 0) {
    emptyMessage.style.display = "none";
    return;
  }
  emptyMessage.style.display = "block";
  if (tasks.length === 0) {
    emptyMessage.textContent = "No tasks yet. Add one above! 🎉";
  } else if (currentFilter === "active") {
    emptyMessage.textContent = "All done! Time for a snack. 🍪";
  } else {
    emptyMessage.textContent = "Nothing ticked off yet. You can do it! 💪";
  }
}

// ---------- 11. Start the app ----------
loadTasks();
render();`,
    output: 'A white to-do card on a green-blue background. Typing "Walk the dog" and pressing Enter (or clicking Add) adds it to the list and the footer says "1 task left". Clicking Add with an empty box shows "✋ Type a task first!" in red. Ticking a task crosses it out and turns its stripe green; the 🗑️ button removes it. All / Active / Done change which tasks are shown, "Clear completed" removes ticked tasks, and after a page refresh every task is still there.'
  },
  explanation: [
    {
      title: 'The big idea: data first, then draw',
      text: 'The app keeps **one source of truth**: the `tasks` array (plus `currentFilter`). The page is just a *picture* of that data. Every action follows the same three-beat rhythm:\n- **Change the data** (push, flip `done`, filter out).\n- **Save** it (`saveTasks()`).\n- **Redraw** the whole list (`render()`).\nBecause `render()` always draws from the array, the page can never get "out of sync" with the data. Big apps like online shops and chat apps are built on exactly this idea.',
      code: `function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id); // 1. change the data
  saveTasks();                                    // 2. save it
  render();                                       // 3. redraw
}`
    },
    {
      title: 'Saving: from array to text and back',
      text: 'localStorage only stores strings. `JSON.stringify(tasks)` turns the array of objects into text like `[{"id":1718,"text":"Feed the cat","done":false}]`. When the page loads, `JSON.parse()` rebuilds the real array from that text. If the text is broken, `JSON.parse` throws an error — the `try/catch` catches it so the app starts with an empty list instead of crashing. The `Array.isArray` check and the `filter` make sure we only accept data that looks like tasks.',
      code: `const parsed = JSON.parse(saved);
if (Array.isArray(parsed)) {
  tasks = parsed.filter((task) => task && typeof task.text === "string");
}`
    },
    {
      title: 'Building each task safely',
      text: '`createTaskElement` builds the `<li>` piece by piece with `createElement`. The user\'s words go in with `textContent`, so if someone types `<img src=x onerror=...>` it shows up as harmless text. Using `innerHTML` with user text would let the browser treat it as real HTML — a classic security bug called **HTML injection**. The listeners are added right here, and each arrow function remembers *its own* `task`, so clicking the 🗑️ next to "Feed the cat" deletes exactly that task.',
      code: `text.textContent = task.text;
checkbox.addEventListener("change", () => toggleTask(task.id));
deleteBtn.addEventListener("click", () => deleteTask(task.id));`
    },
    {
      title: 'Ticking with a class toggle',
      text: 'The look of a finished task lives in the CSS rule `.task.done .task-text { text-decoration: line-through; }`. JavaScript only decides **whether** the `<li>` has the `done` class. `classList.toggle("done", true)` adds it and `classList.toggle("done", false)` removes it — the second argument says which one you want. So `li.classList.toggle("done", task.done === true)` makes the class match the data exactly.',
      code: `li.classList.toggle("done", task.done === true);`
    },
    {
      title: 'Filters, counter and empty messages',
      text: '`getVisibleTasks()` uses `filter()` to choose which tasks to show, but it never changes `tasks` itself — filtering is only about the *view*. The counter always counts from the **full** array, so "3 tasks left" stays correct even when you are looking at the Done filter. `showEmptyMessage` picks a friendly sentence that matches the situation, and `button.dataset.filter` reads the `data-filter` attribute from the HTML so one loop can handle all three buttons.',
      code: `filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    render();
  });
});`
    },
    {
      title: 'Starting up',
      text: 'The last two lines run once, when the page opens: `loadTasks()` fills the `tasks` array from localStorage, then `render()` draws it. Because the function declarations are hoisted (JavaScript reads them before running anything), it is fine that `render` calls functions written further down the file.',
      code: `loadTasks();
render();`
    }
  ],
  mistakes: [
    {
      title: 'Saving the array without JSON.stringify',
      wrong: `localStorage.setItem("todo-tasks", tasks);`,
      right: `localStorage.setItem("todo-tasks", JSON.stringify(tasks));`,
      why: 'localStorage turns whatever you give it into a string. An array of objects becomes the useless text `[object Object]`, and `JSON.parse` then fails when you load. Always stringify before saving and parse after loading.'
    },
    {
      title: 'Changing the data but forgetting to save or render',
      wrong: `function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
}`,
      right: `function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();
  render();
}`,
      why: 'Without `render()` the task stays on the screen even though it is gone from the array. Without `saveTasks()` it disappears now but comes back after a refresh. Every change needs both.'
    },
    {
      title: 'Putting the user\'s text in with innerHTML',
      wrong: `li.innerHTML = \`<span>\${task.text}</span>\`;`,
      right: `const text = document.createElement("span");
text.textContent = task.text;
li.appendChild(text);`,
      why: '`innerHTML` treats the text as real HTML, so a task like `<b>hi</b>` turns bold — and nastier code could run. `textContent` always shows exactly what was typed.'
    },
    {
      title: 'Not trimming the input',
      wrong: `const text = taskInput.value;
if (text === "") {
  return;
}`,
      right: `const text = taskInput.value.trim();
if (text === "") {
  return;
}`,
      why: 'If someone types three spaces, `"   " === ""` is false, so a blank task gets added. `.trim()` removes spaces from both ends first, so `"   "` becomes `""` and the guard catches it.'
    }
  ],
  teacher: {
    overview: 'This is the first "real app" feeling project: data that survives a refresh. The key idea to land is **state → render**: the array is the truth, and `render()` redraws the page from it after every change (change → save → render). If they can explain that rhythm and why we use JSON with localStorage, the project has done its job. Expect 2 sessions: session 1 for Steps 1–7 (add, tick, delete), session 2 for counter, filters, clear and saving.',
    script: [
      'Before the screen: draw three sticky notes on paper ("Feed cat", "Homework", "Football"). Say: "This paper list is our array. Each note is an object with text and a done tick." Write `{ id, text, done }` next to one.',
      'Say: "The page is only a photo of the paper. Every time the paper changes, we take a new photo." That is `render()`. Act it out: tick a note, then "take a photo" (redraw the whole list).',
      'Open the starter. Ask them to find every `id` in the HTML and write the `getElementById` lines (Step 1). Check with `console.log(taskInput)`.',
      'Build Steps 4–6 together. Before running, ask: "What will appear if I click Add with an empty box?" Then show `.trim()` with `"   ".trim()` in the console.',
      'Let them write `toggleTask` and `deleteTask` on their own. If stuck, ask: "Which array method keeps everything except one thing?" (filter).',
      'Demonstrate the refresh problem: add tasks, refresh, they vanish. Ask: "Where could the program write things down so it remembers?" Then add Step 3 and show the saved JSON with `localStorage.getItem("todo-tasks")` in the console.',
      'Break it on purpose: run `localStorage.setItem("todo-tasks", "{oops")` in the console and refresh. Ask why the app did not crash (try/catch).',
      'Finish with the security demo: add the task `<b>hello</b>`. Ask why it is not bold (textContent). Then run the mini quiz.'
    ],
    questionsToAsk: [
      'Why do we call `render()` after every change instead of editing one `<li>`? (The array is the truth; redrawing everything from it keeps the page and data in sync and is simpler.)',
      'What does `JSON.stringify` do, and why do we need it here? (Turns the array into text, because localStorage can only store strings.)',
      'What does `tasks.filter((task) => !task.done)` give us? (A new array with only the tasks that are not done.)',
      'Why does the counter count from `tasks` and not from the visible list? (So the number of tasks left stays correct whatever filter is chosen.)',
      'What would happen without the `try/catch` around `JSON.parse` if the saved text was broken? (An error would stop the script, so nothing would work.)'
    ],
    watchFor: [
      'Forgetting `saveTasks()` in one of the change functions — the bug only shows up after a refresh, so make them test refreshing every time.',
      'Calling `toggleTask(task)` (the object) instead of `toggleTask(task.id)` (the number), then comparing a number to an object.',
      'Using `innerHTML` to add the task text because it is "shorter".',
      'Confusing the full `tasks` array with the filtered `visible` array — e.g. deleting from the visible list.'
    ],
    explorerTips: 'Use the milestone version first (add + delete only, no saving, no filters) and celebrate it working. Keep the sticky-note "paper array" on the table and physically act out each function before writing it. Give them the code for Step 4 to copy and annotate rather than write from scratch. Add saving in a separate session, and leave filters as a stretch.',
    challengerTips: 'Ask them to write Steps 7–10 with only the step titles, no code. Then stretch: double-click a task to edit it, store a `createdAt` time and show "added 5 minutes ago", or add a "Tick all" button. Discuss why `Date.now()` ids could clash if two tasks were created in the same millisecond, and how they could make ids safer.'
  },
  explorer: {
    note: '**Milestone version:** build only adding and deleting first. Steps 1, 2, 4, 5, 6 and the delete half of Step 7 — no saving, no filters, no counter. When tasks appear and disappear correctly, add ticking (Step 7), then saving (Step 3 + 11). Filters and "Clear completed" are a bonus round.'
  },
  challenger: {
    note: '**Stretch feature — edit a task:** when the user double-clicks a task\'s text, swap the `<span>` for an `<input>` holding the old text. Pressing Enter saves the new (trimmed, non-empty) text into the task object; pressing Escape cancels. Remember: change the data, save, render — never edit the `<li>` by hand.'
  },
  extensions: [
    'Add a priority to each task (🔴 high, 🟡 medium, 🟢 low) chosen from a `<select>`, and show a coloured stripe for it.',
    'Add a due date with `<input type="date">` and highlight tasks that are overdue.',
    'Add a "Tick all" button that marks every task as done (and unticks them all if they were already all done).',
    'Show a progress bar under the title: the percentage of tasks that are done.',
    'Remember the chosen filter in localStorage too, so the app opens on the same filter you left it on.',
    'Let the user drag tasks to reorder them, or add ⬆️ / ⬇️ buttons that swap a task with its neighbour in the array.'
  ],
  quiz: [
    {
      q: 'Why do we use `JSON.stringify(tasks)` before `localStorage.setItem`?',
      options: ['To make the tasks load faster', 'To sort the tasks in order', 'Because localStorage can only store text', 'To delete the finished tasks'],
      answer: 2,
      hint: 'What kind of value does localStorage keep?',
      explain: 'localStorage stores strings only. `JSON.stringify` turns the array of objects into JSON text; `JSON.parse` turns it back into a real array when we load.'
    },
    {
      q: 'What does this give?',
      code: `const tasks = [
  { text: "Homework", done: true },
  { text: "Football", done: false },
  { text: "Tidy room", done: false }
];
console.log(tasks.filter((task) => !task.done).length);`,
      options: ['2', '1', '3', '0'],
      answer: 0,
      hint: '`!task.done` is true for tasks that are NOT done.',
      explain: 'Two tasks have `done: false`, so the filter keeps 2 of them and `.length` is 2. That is exactly how the counter works out "2 tasks left".'
    },
    {
      q: 'A user types `<b>Hi</b>` as a task. Which line shows it safely as plain text?',
      options: ['`span.innerHTML = task.text;`', '`span.style = task.text;`', '`span.className = task.text;`', '`span.textContent = task.text;`'],
      answer: 3,
      hint: 'One of these never treats the text as HTML.',
      explain: '`textContent` always shows the exact characters typed. `innerHTML` would turn the text into real HTML, which can be dangerous.'
    },
    {
      q: 'What does this print?',
      code: `const typed = "   ";
const text = typed.trim();
console.log(text === "");`,
      options: ['false', 'true', '"   "', 'An error'],
      answer: 1,
      hint: '`trim()` removes spaces from both ends of a string.',
      explain: 'Trimming three spaces leaves an empty string, so `text === ""` is `true` — and our guard stops the blank task from being added.'
    },
    {
      q: 'What does `li.classList.toggle("done", false)` do?',
      options: ['Adds the `done` class', 'Flips the class: adds it if missing, removes it if there', 'Removes the `done` class (if it is there)', 'Deletes the whole `<li>`'],
      answer: 2,
      hint: 'The second argument tells toggle which way to go.',
      explain: 'With a second argument, `toggle` stops flipping and obeys: `true` means add, `false` means remove. That lets us match the class to `task.done` exactly.'
    }
  ],
  flashcards: [
    { front: 'The "state → render" rhythm', back: 'Change the data, save it, then redraw the page from the data with render().' },
    { front: 'How do you save an array in localStorage?', back: '`localStorage.setItem(key, JSON.stringify(array))` — and load with `JSON.parse(localStorage.getItem(key))` inside try/catch.' },
    { front: 'Why `textContent` for user input?', back: 'It shows the text exactly as typed and never runs it as HTML.' },
    { front: 'What does `"  hi  ".trim()` give?', back: '`"hi"` — spaces removed from both ends.' }
  ],
  summary: [
    'Each task is an **object** `{ id, text, done }` and all tasks live in one **array** — the app\'s state.',
    'Every change follows the rhythm **change the data → saveTasks() → render()**.',
    '`render()` wipes the list and rebuilds it with `createElement` and `textContent`, which keeps user text safe.',
    '`filter()` deletes tasks, clears completed ones, powers the All / Active / Done views and counts tasks left.',
    'localStorage only stores text, so we save with `JSON.stringify` and load with `JSON.parse` inside **try/catch**.'
  ]
});
