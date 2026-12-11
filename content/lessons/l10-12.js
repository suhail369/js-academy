JSA.project({
  id: 'l10-12',
  title: 'Final Capstone: Student Marks Calculator',
  emoji: '🎓',
  difficulty: 'Advanced',
  story: 'This is it — the grand finale! A teacher needs an app to keep track of a class\'s marks: who scored what, each student\'s average and grade, how every subject went, and who is top of the class. Nobody will hold your hand this time: you get a **specification** (a precise description of what the app must do), and you build it yourself, like a real developer. Everything you have learned in six months comes together here.',
  objective: 'Independently build a complete marks calculator. A form adds students with a mark (0–100) for each of four subjects, with full input validation. A results table shows every student\'s marks, average and grade (A–E); you can sort it and remove students. A summary shows the number of students, the class average and the top student, and a statistics table shows each subject\'s average, highest and lowest marks (with names). Everything is saved in localStorage. It brings together objects, arrays, map/filter/reduce, sort, functions, DOM building, events, validation, JSON, localStorage and try/catch.',
  concepts: ['planning data before coding', 'arrays of objects with nested objects', 'map / filter / reduce', 'sort with a compare function', 'Math.max / Math.min with spread', 'functions with return values', 'form validation', 'DOM tables with createElement', 'JSON + localStorage + try/catch'],
  requirements: [
    'The four subjects come from one array `SUBJECTS`; the form\'s mark boxes and the table\'s column headings are built from it, so adding a subject to the array adds it everywhere.',
    'A student can only be added if the name is not empty, is not already used (ignoring capital letters), and **every** mark is filled in and is a number from 0 to 100. Every problem is reported in a clear message and the wrong boxes are outlined in red.',
    'The results table shows each student\'s name, marks, average (to 1 decimal place, worked out with `reduce`) and grade from these bands: **A** 80–100, **B** 70–79, **C** 60–69, **D** 50–59, **E** below 50. Marks under 50 are highlighted.',
    'Each row has a button that removes that student.',
    'The table can be sorted by order added, highest average, lowest average, or name A–Z — without changing the saved order.',
    'A summary shows the number of students, the class average with its grade, and the top student(s) with their average (all names if there is a tie). The top row is highlighted.',
    'A subject statistics table shows, for every subject, the average (using `reduce`), the highest mark and the lowest mark, with the names of the students who got them.',
    'The class is saved to localStorage as JSON and restored on page load; broken or invalid saved data must not crash the app. An empty class shows a friendly message and a button to load an example class.'
  ],
  steps: [
    {
      title: 'Step 1 — Plan before you code',
      text: 'Close the laptop for 15 minutes. On paper:\n- Draw what **one student** looks like as an object. Here it is: `{ id: 1, name: "Maya", marks: { Maths: 92, English: 85, Science: 88, Computing: 97 } }`.\n- The whole class is an **array** of these objects.\n- List the **functions** you will need, with what goes in and what comes out, e.g. `getAverage(student) → number`, `getGrade(average) → "A"…"E"`.\n- Sketch the page: form, summary, results table, subject table.\nThe starter already gives you `SUBJECTS`, the storage key, some example students, the elements and the `makeElement` helper from your portfolio. Read it all before writing anything.',
      code: `const SUBJECTS = ["Maths", "English", "Science", "Computing"];
let students = [];      // each: { id, name, marks: { Maths: 92, ... } }
let nextId = 1;         // a unique id for every student
let sortMode = "added"; // "added", "high", "low" or "name"`
    },
    {
      title: 'Step 2 — Build the form and table header from SUBJECTS',
      text: '**Your task:** write `buildForm()` and `buildTableHead()`. For each subject, `buildForm` creates a `<label>` and an `<input type="number">` (min 0, max 100) inside `#mark-inputs`, and remembers each input in the object `markInputs` using the subject as the key, so later you can write `markInputs["Maths"]`. `buildTableHead` adds a `<th>` for Name, each subject, Average, Grade and an empty one for the remove buttons. **Check:** add `"Art"` to `SUBJECTS` — a fifth box and column should appear. (Then take it out again.)',
      code: `const headings = ["Name", ...SUBJECTS, "Average", "Grade", ""];`
    },
    {
      title: 'Step 3 — Save and load safely',
      text: '**Your task:** `saveStudents()` stores the array as JSON. `loadStudents()` reads it inside `try/catch`. Never trust saved data — a bug or a curious person might have changed it. Write `isValidMark(value)` (a number from 0 to 100) and `isValidStudent(student)` (has a non-empty name, a `marks` object, and a valid mark for **every** subject). The array method `every` returns `true` only if its test is true for every item — perfect here. Keep only valid students, and give each one a fresh id with a `makeStudent(name, marks)` helper. **Check:** in the console run `localStorage.setItem("marks-calculator-students", "{oops")`, refresh: no crash.',
      code: `function isValidMark(value) {
  return typeof value === "number" && value >= 0 && value <= 100;
}

function isValidStudent(student) {
  if (!student || typeof student.name !== "string" || student.name.trim() === "" || !student.marks) {
    return false;
  }
  return SUBJECTS.every((subject) => isValidMark(student.marks[subject]));
}`
    },
    {
      title: 'Step 4 — Read and validate the form',
      text: '**Your task:** `readForm()` returns a new student object if everything is valid, or `null` if not. Collect **all** the problems in an array, so the user can fix them in one go. Watch out for a sneaky trap: `Number("")` is `0`, so an empty box would look like a valid mark of 0! Check for empty text **before** converting. For duplicate names, `some` returns `true` if **at least one** item passes the test. Add the class `invalid` to each wrong box.',
      code: `const text = input.value.trim();
const mark = Number(text);
if (text === "") {
  problems.push(\`Enter a mark for \${subject}.\`);
} else if (!isValidMark(mark)) {
  problems.push(\`\${subject} must be a number from 0 to 100.\`);
}`
    },
    {
      title: 'Step 5 — Add a student',
      text: '**Your task:** listen for the form\'s `submit` event. Call `event.preventDefault()`, then `readForm()`. If it returns `null`, stop. Otherwise push the student, save, render, show a success message such as "✅ Added Maya: average 90.5, grade A.", empty the form with `studentForm.reset()` and put the cursor back in the name box. **Check:** add two students, refresh — still there?'
    },
    {
      title: 'Step 6 — Averages with reduce, grades with bands',
      text: '**Your task:** `getAverage(student)` uses `reduce` over `SUBJECTS` to add up the marks, divides by the number of subjects, and rounds to 1 decimal place (`Math.round(value * 10) / 10`). Rounding *inside* the function means the grade and the number on screen always agree. `getGrade(average)` returns a letter from the bands — check the **highest** band first. **Check:** marks 80, 90, 70, 80 → average 80 → grade A; 79.5 → grade B.',
      code: `function getAverage(student) {
  const total = SUBJECTS.reduce((sum, subject) => sum + student.marks[subject], 0);
  return roundTo1(total / SUBJECTS.length);
}

function getGrade(average) {
  if (average >= 80) {
    return "A";
  }
  // ...B, C, D, then E for everything else
}`
    },
    {
      title: 'Step 7 — The results table',
      text: '**Your task:** `createRow(student, topAverage)` builds one `<tr>`: the name (with a 🏆 for the top student), one `<td>` per subject (class `low` if under 50), the average with `toFixed(1)`, a coloured grade badge (`<span class="grade grade-A">`) and a remove button. Use `textContent` for everything — names are typed by users. `renderTable` empties `#table-body` and adds a row for each student.',
      code: `const gradeCell = makeElement("td", "", "");
gradeCell.appendChild(makeElement("span", \`grade grade-\${grade}\`, grade));
row.appendChild(gradeCell);`
    },
    {
      title: 'Step 8 — Remove a student',
      text: '**Your task:** each remove button calls `removeStudent(student.id)`, which keeps every student **except** that id (`filter`), saves and renders. Removing by **id** is safer than by name or position, because the table may be sorted differently from the array.'
    },
    {
      title: 'Step 9 — Sorting',
      text: '**Your task:** when the `<select>` changes, store its value in `sortMode` and render. `getSortedStudents()` sorts a **copy** (`[...students]`) so the saved "order added" is never lost. `sort` needs a **compare function** `(a, b) => …`: return a negative number to put `a` first, positive to put `b` first. So `getAverage(b) - getAverage(a)` puts the higher average first. For names, `a.name.localeCompare(b.name)` compares text alphabetically. Never use `sort()` with no compare function for numbers — it sorts them as text, so 100 comes before 9!',
      code: `if (sortMode === "high") {
  copy.sort((a, b) => getAverage(b) - getAverage(a));
} else if (sortMode === "name") {
  copy.sort((a, b) => a.name.localeCompare(b.name));
}`
    },
    {
      title: 'Step 10 — The class summary',
      text: '**Your task:** show three cards: the number of students, the class average (the average of all the students\' averages — `map` then `reduce`) with its grade, and the top student. Find the top average with `Math.max(...students.map(getAverage))` — the spread `...` turns the array into separate numbers, which is what `Math.max` needs. Then `filter` the students who have that average, so a tie shows **both** names.',
      code: `const topAverage = Math.max(...students.map(getAverage));
const topNames = students
  .filter((student) => getAverage(student) === topAverage)
  .map((student) => student.name)
  .join(" & ");`
    },
    {
      title: 'Step 11 — Subject statistics',
      text: '**Your task:** for each subject, `map` the class to a list of that subject\'s marks. The average uses `reduce`; the highest and lowest use `Math.max(...marks)` and `Math.min(...marks)`. Then find **who** got them with `filter` + `map` + `join(", ")`. Put one row per subject in `#subject-body`, e.g. "Maths | 68.2 (C) | 92 – Maya | 41 – Kofi".',
      code: `function getSubjectStats(subject) {
  const marks = students.map((student) => student.marks[subject]);
  const total = marks.reduce((sum, mark) => sum + mark, 0);
  const highest = Math.max(...marks);
  const lowest = Math.min(...marks);
  // ...return an object with the average, highest, lowest and the names
}`
    },
    {
      title: 'Step 12 — render(), start-up and the test checklist',
      text: '**Your task:** `render()` draws everything from the `students` array. If the class is empty, hide the summary, table and subject panel and show the empty message with the "Load example class" button; otherwise work out the top average once and draw the summary, table and subject stats. At the bottom: `buildForm(); buildTableHead(); loadStudents(); render();`. Then test **every** line of this checklist:\n- Empty name, empty marks, `-5`, `101`, `72.5` (valid!), a duplicate name like `maya`.\n- Load the example class; check two averages and grades with a calculator.\n- Every sort option; then "Order added" again.\n- Remove a student; the summary and subject stats must update.\n- Make a tie for top student.\n- Refresh: everything is still there. Break the saved data: no crash.'
    }
  ],
  starter: {
    html: `<main class="app">
  <header class="title">
    <h1>🎓 Class Marks Calculator</h1>
    <p>Add students, then see averages, grades and the top of the class.</p>
  </header>

  <section class="panel">
    <h2>➕ Add a student</h2>
    <form id="student-form" novalidate>
      <label for="name-input" class="name-label">Name</label>
      <input id="name-input" type="text" maxlength="30" autocomplete="off" placeholder="e.g. Maya">
      <div id="mark-inputs" class="mark-inputs"></div>
      <p id="form-message" class="form-message"></p>
      <button type="submit" class="btn">Add student</button>
    </form>
  </section>

  <section class="panel">
    <div class="panel-head">
      <h2>📋 Results</h2>
      <label class="sort">Sort by
        <select id="sort-select">
          <option value="added">Order added</option>
          <option value="high">Highest average</option>
          <option value="low">Lowest average</option>
          <option value="name">Name A–Z</option>
        </select>
      </label>
    </div>
    <div id="summary" class="summary"></div>
    <div class="table-wrap">
      <table id="results-table" class="results-table">
        <thead><tr id="table-head"></tr></thead>
        <tbody id="table-body"></tbody>
      </table>
    </div>
    <div id="empty-state" class="empty">
      <p>No students yet. Add one above, or try the example class.</p>
      <button id="sample-btn" class="btn secondary">Load example class</button>
    </div>
  </section>

  <section id="subject-panel" class="panel">
    <h2>📊 Subject statistics</h2>
    <div class="table-wrap">
      <table class="results-table">
        <thead><tr><th>Subject</th><th>Average</th><th>Highest</th><th>Lowest</th></tr></thead>
        <tbody id="subject-body"></tbody>
      </table>
    </div>
  </section>

  <p class="grade-key">Grades: <b>A</b> 80–100 · <b>B</b> 70–79 · <b>C</b> 60–69 · <b>D</b> 50–59 · <b>E</b> below 50</p>
</main>`,
    css: `* { box-sizing: border-box; }
body {
  margin: 0;
  min-height: 100vh;
  padding: 24px 12px;
  font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
  color: #134e4a;
  background: linear-gradient(160deg, #ccfbf1, #e0f2fe);
}
.app { max-width: 900px; margin: 0 auto; }
.title { text-align: center; margin-bottom: 16px; }
.title h1 { margin: 0; font-size: 2rem; color: #0f766e; }
.title p { margin: 6px 0 0; }
.panel {
  margin-bottom: 16px;
  padding: 20px;
  background: #ffffff;
  border-radius: 18px;
  box-shadow: 0 10px 26px rgba(15, 118, 110, 0.12);
}
.panel h2 { margin: 0 0 12px; font-size: 1.3rem; }
.panel-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }
.name-label { display: block; font-weight: bold; }
#name-input { width: 100%; max-width: 320px; }
input, select {
  padding: 9px 12px;
  font: inherit;
  color: #134e4a;
  background: #f0fdfa;
  border: 2px solid #99f6e4;
  border-radius: 10px;
}
input:focus, select:focus { outline: none; border-color: #0d9488; }
input.invalid { border-color: #dc2626; background: #fef2f2; }
.mark-inputs { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 10px; margin-top: 12px; }
.mark-field label { display: block; font-weight: bold; font-size: 0.95rem; }
.mark-field input { width: 100%; }
.form-message { min-height: 1.3em; margin: 12px 0; font-weight: bold; }
.form-message.error { color: #b91c1c; }
.form-message.success { color: #047857; }
.btn {
  padding: 11px 22px;
  font-size: 1rem;
  font-weight: bold;
  color: #ffffff;
  background: #0d9488;
  border: none;
  border-radius: 999px;
  cursor: pointer;
}
.btn:hover { background: #0f766e; }
.btn.secondary { background: #0369a1; }
.sort { font-weight: bold; }
.summary { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 10px; margin: 8px 0 16px; }
.summary-card { display: flex; flex-direction: column; padding: 12px 14px; background: #f0fdfa; border: 2px solid #ccfbf1; border-radius: 14px; }
.summary-emoji { font-size: 1.5rem; }
.summary-label { font-size: 0.85rem; color: #0f766e; }
.summary-value { font-size: 1.15rem; }
.table-wrap { overflow-x: auto; }
.results-table { width: 100%; border-collapse: collapse; font-size: 0.95rem; }
.results-table th { padding: 10px 8px; text-align: left; color: #ffffff; background: #0f766e; }
.results-table th:first-child { border-radius: 10px 0 0 10px; }
.results-table th:last-child { border-radius: 0 10px 10px 0; }
.results-table td { padding: 9px 8px; border-bottom: 1px solid #ccfbf1; }
.results-table tr.top td { background: #fef9c3; }
.name-cell { font-weight: bold; }
.average-cell { font-weight: bold; }
td.low { color: #b91c1c; font-weight: bold; }
.grade { display: inline-block; min-width: 30px; padding: 2px 8px; text-align: center; font-weight: bold; color: #ffffff; border-radius: 999px; }
.grade-A { background: #16a34a; }
.grade-B { background: #0d9488; }
.grade-C { background: #ca8a04; }
.grade-D { background: #ea580c; }
.grade-E { background: #dc2626; }
.remove-btn { padding: 4px 9px; color: #b91c1c; background: #fee2e2; border: none; border-radius: 8px; cursor: pointer; }
.remove-btn:hover { background: #fecaca; }
.empty { padding: 16px; text-align: center; color: #0f766e; }
.grade-key { text-align: center; font-size: 0.9rem; }
.hidden { display: none !important; }
@media (max-width: 600px) {
  .title h1 { font-size: 1.6rem; }
  .panel { padding: 16px; }
}`,
    js: `// 🎓 Class Marks Calculator — Final Capstone (starter)
// This time YOU build it. Each TODO number matches a step of the specification.

// TODO 1: Plan on paper first! The data you will use:
const SUBJECTS = ["Maths", "English", "Science", "Computing"];
const STORAGE_KEY = "marks-calculator-students";

const SAMPLE_STUDENTS = [
  { name: "Maya", marks: { Maths: 92, English: 85, Science: 88, Computing: 97 } },
  { name: "Leo", marks: { Maths: 58, English: 62, Science: 49, Computing: 55 } },
  { name: "Zara", marks: { Maths: 81, English: 90, Science: 76, Computing: 84 } },
  { name: "Kofi", marks: { Maths: 41, English: 48, Science: 52, Computing: 45 } },
  { name: "Mei", marks: { Maths: 73, English: 68, Science: 95, Computing: 66 } },
  { name: "Amir", marks: { Maths: 64, English: 70, Science: 59, Computing: 71 } }
];

let students = [];      // each: { id, name, marks: { Maths: 92, ... } }
let nextId = 1;
let sortMode = "added"; // "added", "high", "low" or "name"

// The elements (grabbed for you)
const studentForm = document.getElementById("student-form");
const nameInput = document.getElementById("name-input");
const markInputsBox = document.getElementById("mark-inputs");
const formMessage = document.getElementById("form-message");
const sortSelect = document.getElementById("sort-select");
const summary = document.getElementById("summary");
const resultsTable = document.getElementById("results-table");
const tableHead = document.getElementById("table-head");
const tableBody = document.getElementById("table-body");
const emptyState = document.getElementById("empty-state");
const sampleBtn = document.getElementById("sample-btn");
const subjectPanel = document.getElementById("subject-panel");
const subjectBody = document.getElementById("subject-body");
const markInputs = {}; // subject -> its <input>

// A helper you already know from your portfolio
function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

// TODO 2: buildForm() and buildTableHead() from SUBJECTS


// TODO 3: saveStudents(), isValidMark(), isValidStudent(), makeStudent(), loadStudents()


// TODO 4: readForm() — return a new student object, or null (and show every problem)


// TODO 5: The form's submit listener — add the student, save, render


// TODO 6: roundTo1(), getAverage() with reduce, getGrade() with bands, formatNumber()


// TODO 7: createRow() and renderTable()


// TODO 8: removeStudent(id)


// TODO 9: getSortedStudents() + the sort <select> listener


// TODO 10: renderSummary() — students, class average, top student(s)


// TODO 11: getSubjectStats() and renderSubjectStats()


// TODO 12: render(), the example-class button, then start up:
// buildForm(); buildTableHead(); loadStudents(); render();
`
  },
  hints: [
    'Plan first: if you cannot say what `getAverage` takes in and gives back, you are not ready to write it yet. Write the function list on paper.',
    'Build and test one function at a time in the console, e.g. `getGrade(79.5)` should give `"B"` and `getAverage(SAMPLE_STUDENTS[0])` should give `90.5`.',
    'Load the example class early (Step 12\'s button) so you have data to test the table, sorting and statistics without typing marks every time.',
    'If an empty mark box is accepted as 0, you converted with `Number()` before checking for empty text.',
    'If `Math.max(marks)` gives `NaN`, you passed the whole array. Spread it: `Math.max(...marks)`.',
    'If sorting messes up "Order added", you sorted `students` itself. Sort a copy: `[...students].sort(...)`.',
    'If the summary or statistics do not change after removing a student, check that `removeStudent` calls `render()` and that `render()` redraws all three parts.'
  ],
  solution: {
    html: `<main class="app">
  <header class="title">
    <h1>🎓 Class Marks Calculator</h1>
    <p>Add students, then see averages, grades and the top of the class.</p>
  </header>

  <section class="panel">
    <h2>➕ Add a student</h2>
    <form id="student-form" novalidate>
      <label for="name-input" class="name-label">Name</label>
      <input id="name-input" type="text" maxlength="30" autocomplete="off" placeholder="e.g. Maya">
      <div id="mark-inputs" class="mark-inputs"></div>
      <p id="form-message" class="form-message"></p>
      <button type="submit" class="btn">Add student</button>
    </form>
  </section>

  <section class="panel">
    <div class="panel-head">
      <h2>📋 Results</h2>
      <label class="sort">Sort by
        <select id="sort-select">
          <option value="added">Order added</option>
          <option value="high">Highest average</option>
          <option value="low">Lowest average</option>
          <option value="name">Name A–Z</option>
        </select>
      </label>
    </div>
    <div id="summary" class="summary"></div>
    <div class="table-wrap">
      <table id="results-table" class="results-table">
        <thead><tr id="table-head"></tr></thead>
        <tbody id="table-body"></tbody>
      </table>
    </div>
    <div id="empty-state" class="empty">
      <p>No students yet. Add one above, or try the example class.</p>
      <button id="sample-btn" class="btn secondary">Load example class</button>
    </div>
  </section>

  <section id="subject-panel" class="panel">
    <h2>📊 Subject statistics</h2>
    <div class="table-wrap">
      <table class="results-table">
        <thead><tr><th>Subject</th><th>Average</th><th>Highest</th><th>Lowest</th></tr></thead>
        <tbody id="subject-body"></tbody>
      </table>
    </div>
  </section>

  <p class="grade-key">Grades: <b>A</b> 80–100 · <b>B</b> 70–79 · <b>C</b> 60–69 · <b>D</b> 50–59 · <b>E</b> below 50</p>
</main>`,
    css: `* { box-sizing: border-box; }
body {
  margin: 0;
  min-height: 100vh;
  padding: 24px 12px;
  font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
  color: #134e4a;
  background: linear-gradient(160deg, #ccfbf1, #e0f2fe);
}
.app { max-width: 900px; margin: 0 auto; }
.title { text-align: center; margin-bottom: 16px; }
.title h1 { margin: 0; font-size: 2rem; color: #0f766e; }
.title p { margin: 6px 0 0; }
.panel {
  margin-bottom: 16px;
  padding: 20px;
  background: #ffffff;
  border-radius: 18px;
  box-shadow: 0 10px 26px rgba(15, 118, 110, 0.12);
}
.panel h2 { margin: 0 0 12px; font-size: 1.3rem; }
.panel-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }
.name-label { display: block; font-weight: bold; }
#name-input { width: 100%; max-width: 320px; }
input, select {
  padding: 9px 12px;
  font: inherit;
  color: #134e4a;
  background: #f0fdfa;
  border: 2px solid #99f6e4;
  border-radius: 10px;
}
input:focus, select:focus { outline: none; border-color: #0d9488; }
input.invalid { border-color: #dc2626; background: #fef2f2; }
.mark-inputs { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 10px; margin-top: 12px; }
.mark-field label { display: block; font-weight: bold; font-size: 0.95rem; }
.mark-field input { width: 100%; }
.form-message { min-height: 1.3em; margin: 12px 0; font-weight: bold; }
.form-message.error { color: #b91c1c; }
.form-message.success { color: #047857; }
.btn {
  padding: 11px 22px;
  font-size: 1rem;
  font-weight: bold;
  color: #ffffff;
  background: #0d9488;
  border: none;
  border-radius: 999px;
  cursor: pointer;
}
.btn:hover { background: #0f766e; }
.btn.secondary { background: #0369a1; }
.sort { font-weight: bold; }
.summary { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 10px; margin: 8px 0 16px; }
.summary-card { display: flex; flex-direction: column; padding: 12px 14px; background: #f0fdfa; border: 2px solid #ccfbf1; border-radius: 14px; }
.summary-emoji { font-size: 1.5rem; }
.summary-label { font-size: 0.85rem; color: #0f766e; }
.summary-value { font-size: 1.15rem; }
.table-wrap { overflow-x: auto; }
.results-table { width: 100%; border-collapse: collapse; font-size: 0.95rem; }
.results-table th { padding: 10px 8px; text-align: left; color: #ffffff; background: #0f766e; }
.results-table th:first-child { border-radius: 10px 0 0 10px; }
.results-table th:last-child { border-radius: 0 10px 10px 0; }
.results-table td { padding: 9px 8px; border-bottom: 1px solid #ccfbf1; }
.results-table tr.top td { background: #fef9c3; }
.name-cell { font-weight: bold; }
.average-cell { font-weight: bold; }
td.low { color: #b91c1c; font-weight: bold; }
.grade { display: inline-block; min-width: 30px; padding: 2px 8px; text-align: center; font-weight: bold; color: #ffffff; border-radius: 999px; }
.grade-A { background: #16a34a; }
.grade-B { background: #0d9488; }
.grade-C { background: #ca8a04; }
.grade-D { background: #ea580c; }
.grade-E { background: #dc2626; }
.remove-btn { padding: 4px 9px; color: #b91c1c; background: #fee2e2; border: none; border-radius: 8px; cursor: pointer; }
.remove-btn:hover { background: #fecaca; }
.empty { padding: 16px; text-align: center; color: #0f766e; }
.grade-key { text-align: center; font-size: 0.9rem; }
.hidden { display: none !important; }
@media (max-width: 600px) {
  .title h1 { font-size: 1.6rem; }
  .panel { padding: 16px; }
}`,
    js: `// 🎓 Class Marks Calculator — Final Capstone

// ---------- 1. The data ----------
const SUBJECTS = ["Maths", "English", "Science", "Computing"];
const STORAGE_KEY = "marks-calculator-students";

const SAMPLE_STUDENTS = [
  { name: "Maya", marks: { Maths: 92, English: 85, Science: 88, Computing: 97 } },
  { name: "Leo", marks: { Maths: 58, English: 62, Science: 49, Computing: 55 } },
  { name: "Zara", marks: { Maths: 81, English: 90, Science: 76, Computing: 84 } },
  { name: "Kofi", marks: { Maths: 41, English: 48, Science: 52, Computing: 45 } },
  { name: "Mei", marks: { Maths: 73, English: 68, Science: 95, Computing: 66 } },
  { name: "Amir", marks: { Maths: 64, English: 70, Science: 59, Computing: 71 } }
];

let students = [];      // each: { id, name, marks: { Maths: 92, ... } }
let nextId = 1;         // a unique id for every student
let sortMode = "added"; // "added", "high", "low" or "name"

const studentForm = document.getElementById("student-form");
const nameInput = document.getElementById("name-input");
const markInputsBox = document.getElementById("mark-inputs");
const formMessage = document.getElementById("form-message");
const sortSelect = document.getElementById("sort-select");
const summary = document.getElementById("summary");
const resultsTable = document.getElementById("results-table");
const tableHead = document.getElementById("table-head");
const tableBody = document.getElementById("table-body");
const emptyState = document.getElementById("empty-state");
const sampleBtn = document.getElementById("sample-btn");
const subjectPanel = document.getElementById("subject-panel");
const subjectBody = document.getElementById("subject-body");
const markInputs = {}; // subject -> its <input>

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

// ---------- 2. Build the form and table header from SUBJECTS ----------
function buildForm() {
  SUBJECTS.forEach((subject) => {
    const field = makeElement("div", "mark-field", "");
    const label = makeElement("label", "", subject);
    const input = document.createElement("input");
    input.type = "number";
    input.min = "0";
    input.max = "100";
    input.step = "any";
    input.id = \`mark-\${subject}\`;
    input.placeholder = "0–100";
    label.htmlFor = input.id;

    field.appendChild(label);
    field.appendChild(input);
    markInputsBox.appendChild(field);
    markInputs[subject] = input; // remember it, e.g. markInputs["Maths"]
  });
}

function buildTableHead() {
  const headings = ["Name", ...SUBJECTS, "Average", "Grade", ""];
  headings.forEach((heading) => {
    tableHead.appendChild(makeElement("th", "", heading));
  });
}

// ---------- 3. Saving and loading (never trust saved data!) ----------
function saveStudents() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}

function isValidMark(value) {
  return typeof value === "number" && value >= 0 && value <= 100;
}

function isValidStudent(student) {
  if (!student || typeof student.name !== "string" || student.name.trim() === "" || !student.marks) {
    return false;
  }
  return SUBJECTS.every((subject) => isValidMark(student.marks[subject]));
}

function makeStudent(name, marks) {
  const copy = {};
  SUBJECTS.forEach((subject) => {
    copy[subject] = marks[subject];
  });
  const student = { id: nextId, name: name.trim(), marks: copy };
  nextId++;
  return student;
}

function loadStudents() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === null) {
      return; // nothing saved yet
    }
    const parsed = JSON.parse(saved);
    if (Array.isArray(parsed)) {
      students = parsed
        .filter(isValidStudent)
        .map((student) => makeStudent(student.name, student.marks));
    }
  } catch (error) {
    console.warn("Saved marks were broken, so we start with an empty class.", error);
    students = [];
  }
}

// ---------- 4. Reading and validating the form ----------
function setFormMessage(text, type) {
  formMessage.textContent = text;
  formMessage.className = \`form-message \${type}\`;
}

function readForm() {
  const problems = [];
  const name = nameInput.value.trim();
  nameInput.classList.remove("invalid");

  if (name === "") {
    problems.push("Please enter a name.");
    nameInput.classList.add("invalid");
  } else if (students.some((student) => student.name.toLowerCase() === name.toLowerCase())) {
    problems.push(\`There is already a student called \${name}.\`);
    nameInput.classList.add("invalid");
  }

  const marks = {};
  SUBJECTS.forEach((subject) => {
    const input = markInputs[subject];
    const text = input.value.trim();
    const mark = Number(text);
    input.classList.remove("invalid");

    // check for empty FIRST: Number("") is 0!
    if (text === "") {
      problems.push(\`Enter a mark for \${subject}.\`);
      input.classList.add("invalid");
    } else if (!isValidMark(mark)) {
      problems.push(\`\${subject} must be a number from 0 to 100.\`);
      input.classList.add("invalid");
    } else {
      marks[subject] = mark;
    }
  });

  if (problems.length > 0) {
    setFormMessage(\`⚠️ \${problems.join(" ")}\`, "error");
    return null;
  }
  return makeStudent(name, marks);
}

// ---------- 5. Adding a student ----------
studentForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const student = readForm();
  if (student === null) {
    return; // the problems are already showing
  }
  students.push(student);
  saveStudents();
  render();

  const average = getAverage(student);
  setFormMessage(\`✅ Added \${student.name}: average \${formatNumber(average)}, grade \${getGrade(average)}.\`, "success");
  studentForm.reset();
  nameInput.focus();
});

// ---------- 6. Averages and grades ----------
function roundTo1(value) {
  return Math.round(value * 10) / 10;
}

function getAverage(student) {
  const total = SUBJECTS.reduce((sum, subject) => sum + student.marks[subject], 0);
  return roundTo1(total / SUBJECTS.length);
}

function getGrade(average) {
  if (average >= 80) {
    return "A";
  } else if (average >= 70) {
    return "B";
  } else if (average >= 60) {
    return "C";
  } else if (average >= 50) {
    return "D";
  }
  return "E";
}

function formatNumber(value) {
  return value.toFixed(1);
}

// ---------- 7. The results table ----------
function createRow(student, topAverage) {
  const row = document.createElement("tr");
  const average = getAverage(student);
  const grade = getGrade(average);

  let nameText = student.name;
  if (average === topAverage) {
    row.classList.add("top");
    nameText = \`🏆 \${student.name}\`;
  }
  row.appendChild(makeElement("td", "name-cell", nameText));

  SUBJECTS.forEach((subject) => {
    const mark = student.marks[subject];
    let className = "";
    if (mark < 50) {
      className = "low";
    }
    row.appendChild(makeElement("td", className, mark));
  });

  row.appendChild(makeElement("td", "average-cell", formatNumber(average)));

  const gradeCell = makeElement("td", "", "");
  gradeCell.appendChild(makeElement("span", \`grade grade-\${grade}\`, grade));
  row.appendChild(gradeCell);

  const removeCell = makeElement("td", "", "");
  const removeBtn = makeElement("button", "remove-btn", "✖");
  removeBtn.title = \`Remove \${student.name}\`;
  removeBtn.setAttribute("aria-label", \`Remove \${student.name}\`);
  removeBtn.addEventListener("click", () => removeStudent(student.id));
  removeCell.appendChild(removeBtn);
  row.appendChild(removeCell);

  return row;
}

function renderTable(topAverage) {
  tableBody.innerHTML = "";
  getSortedStudents().forEach((student) => {
    tableBody.appendChild(createRow(student, topAverage));
  });
}

// ---------- 8. Removing a student ----------
function removeStudent(id) {
  students = students.filter((student) => student.id !== id);
  saveStudents();
  render();
}

// ---------- 9. Sorting (a copy, so "order added" is never lost) ----------
function getSortedStudents() {
  const copy = [...students];
  if (sortMode === "high") {
    copy.sort((a, b) => getAverage(b) - getAverage(a));
  } else if (sortMode === "low") {
    copy.sort((a, b) => getAverage(a) - getAverage(b));
  } else if (sortMode === "name") {
    copy.sort((a, b) => a.name.localeCompare(b.name));
  }
  return copy;
}

sortSelect.addEventListener("change", () => {
  sortMode = sortSelect.value;
  render();
});

// ---------- 10. The class summary ----------
function makeCard(emoji, label, value) {
  const card = makeElement("div", "summary-card", "");
  card.appendChild(makeElement("span", "summary-emoji", emoji));
  card.appendChild(makeElement("span", "summary-label", label));
  card.appendChild(makeElement("strong", "summary-value", value));
  return card;
}

function renderSummary(topAverage) {
  const averages = students.map(getAverage);
  const classTotal = averages.reduce((sum, average) => sum + average, 0);
  const classAverage = roundTo1(classTotal / averages.length);

  // everyone with the top average (there might be a tie!)
  const topNames = students
    .filter((student) => getAverage(student) === topAverage)
    .map((student) => student.name)
    .join(" & ");

  summary.innerHTML = "";
  summary.appendChild(makeCard("👥", "Students", students.length));
  summary.appendChild(makeCard("📈", "Class average", \`\${formatNumber(classAverage)} (grade \${getGrade(classAverage)})\`));
  summary.appendChild(makeCard("🏆", "Top student", \`\${topNames}: \${formatNumber(topAverage)}\`));
}

// ---------- 11. Subject statistics ----------
function namesWithMark(subject, mark) {
  return students
    .filter((student) => student.marks[subject] === mark)
    .map((student) => student.name)
    .join(", ");
}

function getSubjectStats(subject) {
  const marks = students.map((student) => student.marks[subject]);
  const total = marks.reduce((sum, mark) => sum + mark, 0);
  const highest = Math.max(...marks);
  const lowest = Math.min(...marks);
  return {
    average: roundTo1(total / marks.length),
    highest: highest,
    lowest: lowest,
    highestNames: namesWithMark(subject, highest),
    lowestNames: namesWithMark(subject, lowest)
  };
}

function renderSubjectStats() {
  subjectBody.innerHTML = "";
  SUBJECTS.forEach((subject) => {
    const stats = getSubjectStats(subject);
    const row = document.createElement("tr");
    row.appendChild(makeElement("td", "name-cell", subject));
    row.appendChild(makeElement("td", "", \`\${formatNumber(stats.average)} (\${getGrade(stats.average)})\`));
    row.appendChild(makeElement("td", "", \`\${stats.highest} – \${stats.highestNames}\`));
    row.appendChild(makeElement("td", "", \`\${stats.lowest} – \${stats.lowestNames}\`));
    subjectBody.appendChild(row);
  });
}

// ---------- 12. Draw everything + start up ----------
function render() {
  const hasStudents = students.length > 0;
  summary.classList.toggle("hidden", !hasStudents);
  resultsTable.classList.toggle("hidden", !hasStudents);
  subjectPanel.classList.toggle("hidden", !hasStudents);
  emptyState.classList.toggle("hidden", hasStudents);

  if (!hasStudents) {
    tableBody.innerHTML = "";
    return;
  }

  const topAverage = Math.max(...students.map(getAverage));
  renderSummary(topAverage);
  renderTable(topAverage);
  renderSubjectStats();
}

sampleBtn.addEventListener("click", () => {
  students = SAMPLE_STUDENTS.map((student) => makeStudent(student.name, student.marks));
  saveStudents();
  render();
  setFormMessage("✅ Example class loaded. Try sorting it, or add yourself!", "success");
});

buildForm();
buildTableHead();
loadStudents();
render();`,
    output: 'A teal-and-white app. The "Add a student" form has a name box and four mark boxes (Maths, English, Science, Computing). With no students, the results area says "No students yet…" with a "Load example class" button. Loading it shows three summary cards (Students: 6, Class average: 69.6 (grade C), Top student: Maya: 90.5), a table with each student\'s marks (marks under 50 in red), average and a coloured grade badge (Maya A, Leo D, Zara A, Kofi E, Mei B, Amir C), with Maya\'s row highlighted in yellow with a 🏆, and a subject table such as "Maths | 68.2 (C) | 92 – Maya | 41 – Kofi". Submitting with empty or out-of-range marks shows a red ⚠️ message and red boxes; a valid student appears instantly with a green ✅ message. Sorting reorders the table, ✖ removes a student and everything updates, and the class is still there after a refresh.'
  },
  explanation: [
    {
      title: 'One data model, many views',
      text: 'The whole app is built on one array of student objects, each with a nested `marks` object keyed by subject name. **Nothing is stored twice**: averages, grades, the top student and the subject statistics are all *calculated* from that array whenever `render()` runs. This means they can never be wrong or out of date — remove a student and every number updates. `SUBJECTS` drives the form, the table columns, the averages and the statistics, so adding `"Art"` to it is a one-line change.',
      code: `{ id: 1, name: "Maya", marks: { Maths: 92, English: 85, Science: 88, Computing: 97 } }`
    },
    {
      title: 'reduce for averages',
      text: '`reduce` walks through a list carrying a running total. In `getAverage`, it walks through the **subject names** and adds `student.marks[subject]` each time, starting from 0. The same pattern gives each subject\'s average (reduce over that subject\'s marks) and the class average (reduce over the students\' averages). Rounding to 1 decimal place inside `getAverage` means the number on screen and the grade are always based on exactly the same value.',
      code: `const total = SUBJECTS.reduce((sum, subject) => sum + student.marks[subject], 0);
return roundTo1(total / SUBJECTS.length);`
    },
    {
      title: 'Validation and the Number("") trap',
      text: '`readForm` collects every problem in an array, so the user sees them all at once, and marks each wrong box red. It checks for empty text **before** converting, because `Number("")` is `0` — without that check, an empty box would silently count as a mark of zero. `isValidMark` then accepts only numbers from 0 to 100 (`NaN` fails both comparisons, so text that is not a number is rejected too). Duplicate names are found with `some`, comparing in lower case so "maya" and "Maya" count as the same.',
      code: `if (text === "") {
  problems.push(\`Enter a mark for \${subject}.\`);
} else if (!isValidMark(mark)) {
  problems.push(\`\${subject} must be a number from 0 to 100.\`);
}`
    },
    {
      title: 'Never trust saved data',
      text: 'localStorage could hold anything: broken JSON, an old version of the data, or a student with a mark of 500. `loadStudents` uses `try/catch` for broken JSON, `Array.isArray` for the wrong shape, and `filter(isValidStudent)` to drop any student whose name or marks are not valid — `every` checks that **all** subjects have a valid mark. `makeStudent` copies only the subjects we know about and gives each student a fresh id.',
      code: `students = parsed
  .filter(isValidStudent)
  .map((student) => makeStudent(student.name, student.marks));`
    },
    {
      title: 'Sorting a copy with a compare function',
      text: '`sort` changes the array it is called on, so we sort a **copy** (`[...students]`); the original keeps the "order added". The compare function decides the order of any two students: a negative result puts `a` first, a positive one puts `b` first. `getAverage(b) - getAverage(a)` is positive when `b` is higher, so higher averages come first. `localeCompare` does the same job for text, putting names in alphabetical order.',
      code: `copy.sort((a, b) => getAverage(b) - getAverage(a)); // highest first`
    },
    {
      title: 'Highest, lowest and ties',
      text: '`Math.max` and `Math.min` want separate numbers, not an array — the spread `...marks` unpacks the array into them. To show **who** got that mark, `filter` keeps the students with that exact mark, `map` turns them into names, and `join` glues the names together. Because we filter instead of picking just one student, ties are handled automatically: two students on 92 in Maths are both shown.',
      code: `const highest = Math.max(...marks);
const names = students
  .filter((student) => student.marks[subject] === highest)
  .map((student) => student.name)
  .join(", ");`
    }
  ],
  mistakes: [
    {
      title: 'Converting before checking for an empty box',
      wrong: `const mark = Number(input.value);
if (mark < 0 || mark > 100) {
  problems.push("Mark must be 0–100");
}`,
      right: `const text = input.value.trim();
const mark = Number(text);
if (text === "") {
  problems.push("Enter a mark");
} else if (!isValidMark(mark)) {
  problems.push("Mark must be 0–100");
}`,
      why: '`Number("")` is `0`, which is between 0 and 100 — so a forgotten mark is quietly saved as zero and drags the average down. Check for empty text first.'
    },
    {
      title: 'Grade bands in the wrong order',
      wrong: `if (average >= 50) {
  return "D";
} else if (average >= 80) {
  return "A";
}`,
      right: `if (average >= 80) {
  return "A";
} else if (average >= 70) {
  return "B";
} // ...then C, D, and "E" last`,
      why: 'An `if / else if` chain stops at the **first** true condition. 95 is `>= 50`, so it gets a D and never reaches the A check. Always test the highest band first.'
    },
    {
      title: 'Sorting numbers without a compare function',
      wrong: `const averages = [9, 80, 100];
averages.sort(); // [100, 80, 9]`,
      right: `const averages = [9, 80, 100];
averages.sort((a, b) => a - b); // [9, 80, 100]`,
      why: 'Without a compare function, `sort` turns everything into text and sorts letter by letter, so `"100"` comes before `"80"` and `"9"` (because "1" comes before "8" and "9"). For numbers, always give a compare function.'
    },
    {
      title: 'Passing an array straight to Math.max',
      wrong: `const marks = [92, 58, 81];
console.log(Math.max(marks)); // NaN`,
      right: `const marks = [92, 58, 81];
console.log(Math.max(...marks)); // 92`,
      why: '`Math.max` expects separate numbers like `Math.max(92, 58, 81)`. Given a whole array it cannot compare it and returns `NaN`. The spread operator `...` unpacks the array.'
    }
  ],
  teacher: {
    overview: 'This is the course finale and it is built **independently**: the steps are a specification, not a tutorial. Your role changes from teacher to client and reviewer. Allow 4 sessions: (1) planning, (2–3) independent build, (4) testing, review and assessment. Success is not "identical to the solution" — it is a working app that meets the requirements, built and **explained** by the student.\n\n**Assessment rubric** — score each row 1–4 (4 = excellent, 3 = secure, 2 = developing, 1 = beginning), total out of 24:\n- **Functionality:** how many requirements work when tested against the Step 12 checklist.\n- **Data and logic:** correct averages, grades and statistics; sensible use of objects, `map`/`filter`/`reduce` and `sort`.\n- **Robustness:** validation messages, the empty class, duplicate names, broken saved data — nothing crashes.\n- **Code quality:** clear names, small functions that do one job, comments, consistent indentation, no copy-paste blocks.\n- **Design and usability:** clear layout, helpful messages, works on a narrow screen.\n- **Explanation:** can walk you through the code and make a small live change.\n\n**Bands:** 21–24 outstanding · 16–20 secure · 11–15 developing · 10 or below: revisit Levels 9–10 together before moving on. Use the same rubric for both students but compare each one against their own starting point too — the Explorer path milestone is a genuine success.',
    script: [
      'Session 1 — the brief: read the story and requirements together like a client meeting. Say: "I am your client. You can ask me anything about WHAT the app should do. HOW to build it is your job." Let them ask questions (e.g. "Can marks have decimals?" — yes).',
      'Session 1 — planning (no laptops): each student draws the student object, lists every function with its input and output, and sketches the page. Check the plan and approve it before any coding. A good plan is worth marks in "Data and logic".',
      'Sessions 2–3 — independent build: they work through the TODOs in order, testing each function in the console. Give each student 3 "hint tokens" per session. Questions about the spec are free; spending a token gets one nudge (a question back or a pointer to an earlier lesson), never finished code.',
      'During the build, sit back and observe. Note on the rubric sheet what you see: how they debug, whether they read error messages, how they test. Praise good habits out loud ("I like that you tested getGrade with 79.5").',
      'Session 4 — testing: each student runs the full Step 12 checklist on their **own** app and fixes what fails. Then swap: each tests the other\'s app and reports bugs politely, like a real QA tester.',
      'Session 4 — code review: ask them to show you one function they are proud of and one they would improve with more time. Ask "Why did you choose…?" questions from the list below.',
      'Session 4 — live change request (part of the Explanation score): ask them to add "Art" as a fifth subject, or change the A band to 85+. In a well-built app this is a one-line change; watch how they find where to make it.',
      'Close the course: score the rubric together with each student, celebrate with a demo to family, and add the project to their portfolio from l10-10. Award the Project Builder badge!'
    ],
    questionsToAsk: [
      'Why are averages calculated every time instead of being stored in each student object? (So they can never be out of date — the marks are the single source of truth.)',
      'Why do you sort a copy of the array? (`sort` changes the array it is called on; the copy keeps the "order added".)',
      'What does `Number("")` give, and why does that matter here? (0 — an empty box would be accepted as a zero mark unless we check for empty text first.)',
      'How does your app cope if two students share the top average? (`filter` finds every student with that average, so both names are shown.)',
      'What would you need to change to add a fifth subject? (Only the `SUBJECTS` array, if the form, table and maths all read from it.)',
      'Which part was hardest, and how did you get unstuck?'
    ],
    watchFor: [
      'Jumping straight into code without a plan — insist on the paper plan first; it saves hours.',
      'Copy-pasting four nearly identical blocks (one per subject) instead of looping over `SUBJECTS`.',
      'Storing averages or grades inside the student objects, which then go stale after edits.',
      'Accepting empty boxes as 0 (`Number("")`), or using `==` comparisons.',
      'Asking for code instead of hints. Redirect with "What does the spec say?" and "Which earlier project did something similar?" (the To-Do list for save/load/remove, the portfolio for `makeElement`).',
      'Frustration near the end — remind them that real developers also build in small steps and test constantly.'
    ],
    explorerTips: 'Use the Explorer milestone as the target: three subjects, add students, a table with average and grade, saving. Provide the SUBJECTS-driven `buildForm` and `buildTableHead` code, and the reduce line for `getAverage`, so the energy goes into the core logic. Break the build into very small, ticked-off checkpoints on paper and celebrate each one. Sorting and subject statistics are bonus levels. Score the rubric against the milestone requirements — finishing the milestone well is a secure pass.',
    challengerTips: 'Give them only the requirements list — no steps, no starter TODOs — and ask for a written plan first. Expect full validation and tie handling. Stretch goals: edit a student\'s marks, export the class as CSV text, a bar chart of averages made from `<div>`s with widths, per-subject grade counts with `reduce` into an object, or undo for the last removal. Ask them to write two "test" functions that `console.log` whether `getGrade` and `getAverage` give the right answers for tricky inputs.'
  },
  explorer: {
    note: '**Milestone version:** three subjects (Maths, English, Science). Add students with the form (name and marks must not be empty; marks 0–100), show a table with each student\'s marks, average (with `reduce`) and grade, and save to localStorage. That is a complete, useful app! Bonus levels in order: remove buttons → the top student → sorting → subject statistics.'
  },
  challenger: {
    note: '**Stretch feature — edit and chart:** add an ✏️ button on each row that loads that student\'s name and marks back into the form; the submit button then says "Save changes" and updates the existing student (keep the same id, and do not complain that the name is a duplicate of itself). Then add a bar chart: one `<div>` per student whose width is their average as a percentage, coloured by grade, sorted with the table.'
  },
  extensions: [
    'Add an ✏️ edit button that loads a student back into the form and saves the changes.',
    'Draw a bar chart of student averages using `<div>`s whose width is the average as a percentage.',
    'Count how many students got each grade (A–E) using `reduce` into an object, and show it as a little table.',
    'Add a search box that filters the table by name as you type.',
    'Export the class as CSV text (name,maths,english,…) in a `<textarea>` so it can be copied into a spreadsheet.',
    'Add an "Undo" button that brings back the last student you removed.',
    'Let the teacher add or remove subjects from the page itself (saved in localStorage too).'
  ],
  quiz: [
    {
      q: 'What does this print?',
      code: `const marks = [80, 90, 70];
const total = marks.reduce((sum, mark) => sum + mark, 0);
console.log(total / marks.length);`,
      options: ['240', '80', '3', 'undefined'],
      answer: 1,
      hint: 'First reduce adds everything up; then we divide by how many marks there are.',
      explain: '`reduce` gives 0 + 80 + 90 + 70 = 240, and 240 / 3 = 80. That is exactly how `getAverage` works.'
    },
    {
      q: 'Using the bands A 80+, B 70+, C 60+, D 50+, otherwise E, which grade does `getGrade(79.5)` return?',
      options: ['A', 'C', 'B', 'E'],
      answer: 2,
      hint: 'Is 79.5 at least 80? Is it at least 70?',
      explain: '79.5 is not `>= 80`, so it is not an A. It is `>= 70`, so the chain stops there and returns "B".'
    },
    {
      q: 'What does this print?',
      code: `const averages = [55, 90, 72];
const sorted = [...averages].sort((a, b) => b - a);
console.log(sorted);`,
      options: ['[90, 72, 55]', '[55, 72, 90]', '[55, 90, 72]', '[72, 55, 90]'],
      answer: 0,
      hint: '`b - a` is positive when b is bigger, so bigger numbers move to the front.',
      explain: 'The compare function `(a, b) => b - a` sorts from highest to lowest: `[90, 72, 55]`. The spread made a copy, so `averages` is unchanged.'
    },
    {
      q: 'Why do we write `Math.max(...marks)` instead of `Math.max(marks)`?',
      options: ['To make a copy of the marks', 'To sort the marks first', 'It is just a different style; both work', 'Math.max needs separate numbers, and `...` unpacks the array into them'],
      answer: 3,
      hint: 'Try `Math.max([1, 5, 3])` in the console. What do you get?',
      explain: '`Math.max([1, 5, 3])` gives `NaN` because it cannot compare an array. The spread turns it into `Math.max(1, 5, 3)`, which gives 5.'
    },
    {
      q: 'What does this print — and why is it a trap for the marks form?',
      code: `console.log(Number(""));`,
      options: ['NaN', 'undefined', '""', '0'],
      answer: 3,
      hint: 'An empty string converts to a number you might not expect.',
      explain: '`Number("")` is `0`. An empty mark box would look like a real mark of zero, so the form must check for empty text **before** converting.'
    }
  ],
  flashcards: [
    { front: 'reduce for a total', back: '`list.reduce((sum, item) => sum + item, 0)` — walks the list carrying a running total that starts at 0.' },
    { front: 'Compare function for "highest first"', back: '`(a, b) => b - a` (sort a copy: `[...list].sort(...)`).' },
    { front: 'every vs some', back: '`every` is true if ALL items pass the test; `some` is true if AT LEAST ONE does.' },
    { front: 'Why calculate averages instead of storing them?', back: 'The marks are the single source of truth, so calculated values are never out of date.' }
  ],
  summary: [
    'Plan the **data** first: an array of student objects with a nested `marks` object, and one `SUBJECTS` array that drives everything.',
    'Calculate, do not store: averages (`reduce`), grades (bands, highest first), top students and subject stats are all worked out in `render()`.',
    'Validate everything users type (empty first — `Number("")` is 0!) and everything loaded from storage (`try/catch`, `every`).',
    'Sort a **copy** with a compare function; use `Math.max(...list)` and `filter` + `map` + `join` to find highest, lowest and ties.',
    'You built a complete app from a specification — planning, coding, testing and explaining it — exactly like a real developer. 🎓'
  ]
});
