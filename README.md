# JS Academy — an interactive JavaScript course for two young coders

A complete, self-contained learning website: **105 lessons and projects** across 10 levels,
a sandboxed code playground, quizzes and tests, revision with flashcards, homework,
gamification (XP, ranks, 26 badges, streaks, level certificates), two learning paths,
a 26-week teaching timetable and a full Teacher mode.

No build step, no frameworks, no installation needed.

---

## 1. Start it

### Option A — just open it (one computer)

Double-click **`index.html`** (or drag it into Chrome, Edge, Firefox or Safari).

Everything works offline from the file, except:
- the nice fonts (it falls back to system fonts without internet), and
- lessons/projects that fetch live weather data (they need internet and say so).

### Option B — run the tiny server (needed for multi-device sync)

You need [Node.js](https://nodejs.org) 14 or newer. In a terminal, from this folder:

```bash
node server/server.js
```

It prints addresses like:

```
On this computer:   http://localhost:8080
On your home Wi-Fi: http://192.168.1.20:8080
```

Open the Wi-Fi address on any laptop/tablet in the house. Press `Ctrl+C` to stop.

Options (environment variables): `PORT=9000`, `HOST=127.0.0.1` (this computer only),
`SYNC_KEY=someword` (devices must enter the same key in Settings → Sync).

---

## 2. Where is progress saved? (honest version)

- Progress is saved in the browser's **localStorage**: per browser, per device.
  Two laptops do **not** share progress automatically, and clearing browser data deletes it.
- **Backups:** Teacher mode → Settings → *Export backup* downloads a `.json` file;
  *Import backup* restores it (also a way to move progress to another computer).
- **Cloud sync (recommended):** progress is copied to your own **Firebase** project, so every
  device signed in to the same family account shares it — including the published website.
  See section 7. Each device still saves locally first, so it works offline and catches up later.
- **Home-network sync (alternative):** run Option B on one computer, open the app from that address on
  every device, then in Teacher mode → Settings → *Home-network sync*, tick
  *Sync progress with the server* **on each device**. The server keeps `server/data/state.json`
  and merges updates: each student's progress is merged separately (newest wins per student),
  so both kids can work on different devices at the same time.
  Sync pushes after every change and pulls every 30 seconds and when a tab regains focus.
- The server is meant for a trusted home network. It is not hardened for the public internet.

---

## 3. First run

1. A setup box asks for both students' names, ages, avatars and starting paths,
   an optional **Teacher PIN** and the course start date.
2. Students pick their profile on the "Who's coding today?" screen.
3. The teacher picks **Teacher** (PIN-protected if set).

The PIN is an honesty lock to stop peeking at answers — not real security.

---

## 4. What's inside

| Area | What it does |
|---|---|
| **Dashboard** | Greeting, Continue Learning, course %, level, lessons done, average quiz, streak, daily tasks, teacher assignments, revision suggestions, recent badges, 12-week activity heatmap |
| **Curriculum** | 10 levels → lessons. Lessons unlock in order (teacher can unlock early or switch locking off) |
| **Lesson** | 5 stages: *Learn* (objectives, explanation, key words, real-life example, visual diagram) → *Code* (syntax, runnable example, line-by-line, expected output, common mistakes, Challenger "going deeper") → *Practise* (≥5 questions + path extras + challenge; hints before solutions) → *Quiz* (5 MCQs, 2 tries, ½ point on retry) → *Wrap up* (summary, flashcards, complete). Teacher mode adds a *Teacher* tab with the teaching script and an answer key |
| **Projects** | Mission, requirements checklist, step-by-step instructions, starter code, hints one at a time, full solution (unlocks after real effort), explanation, mistakes, quiz, extension challenges. Code is saved automatically in a project workspace |
| **Playground** | HTML/CSS/JS editors, live page preview, console, friendly error messages with line highlighting, infinite-loop protection, auto-run, 30 ready-made examples, save/open "My code", download as a `.html` page |
| **Quizzes & tests** | Mixed tests, predict-the-output, bug hunt, a test per level (fresh random questions each time), challenge arena, teacher's own questions, test history |
| **Revision** | Weak-topic recommendations (from wrong answers, low quizzes, unfinished lessons), retry wrong answers, Leitner flashcards (boxes 1–5), weekly revision quiz, "last time you learned…" recap |
| **Homework** | Assignments from the teacher, questions + optional code/text task, submit, see feedback |
| **Achievements** | XP, 10 ranks, 26 badges, level certificates, activity heatmap |
| **Teacher mode** | Side-by-side overview with path suggestions, progress matrix, detailed student reports (quiz scores, incorrect answers with their actual answers, revision needs, private notes, unlock lessons, change path, "view course as student"), assign lessons/homework, question bank (MCQ, true/false, fill-the-blanks, predict, write-the-code with auto-checking, explain-in-words), submissions review with feedback, 26-week timetable, a teacher guide for every level |

### Learning paths
Both paths teach **exactly the same JavaScript**.
- 🧭 **Explorer** — steadier pace, extra analogies, more visual and repeated practice.
- ⚡ **Challenger** — faster pace, harder practice, "going deeper" sections.

The app suggests switching paths from real results (quiz averages and first-try accuracy
over recent lessons) — never from age. The teacher decides.

### XP rules
Lesson 40 · project 120 · quiz score ÷ 2 the first time (improvements earn the difference) ·
practice answer 8 (Challenger 12, +2 first try without hints) · challenge 25 · homework 30 ·
flashcard 1 · badges add their own bonus.

---

## 5. How student code is run (security)

Student code **never runs in the app's own page**. Each run creates a fresh
`<iframe sandbox="allow-scripts allow-modals allow-forms">` **without** `allow-same-origin`,
so the code runs in an opaque origin: it cannot read the app's localStorage, cookies or DOM.
Console output comes back through `postMessage` with a one-time token and a source check.
`localStorage` inside the sandbox is a safe stand-in that is saved separately per student,
so the Local Storage lessons still work. Loops are instrumented so an infinite loop is
stopped after ~2.5 seconds instead of freezing the page. No `eval()` is used by the app.

---

## 6. Project layout

```
index.html              app entry
css/styles.css          design system (dark + light themes, responsive)
js/core/                format, util, content loader, store (localStorage), game rules, merge,
                        sync (home server), cloud + firebase-config (Firebase)
js/components/          editor, sandbox, ui widgets, visual diagrams, questions/assessments
js/pages/               one file per page
js/data/                syllabus (single source of truth), 26-week schedule, playground examples
content/lessons/        one file per lesson/project (l1-1.js … l10-12.js)
content/levels/         teacher guide per level
server/server.js        optional zero-dependency server + sync API
firestore.rules         Firestore security rules (paste into Firebase console)
netlify.toml, 404.html  Netlify hosting settings
tools/validate.js       content checker (runs every example and solution, checks outputs)
docs/CONTENT_GUIDE.md   how to write or edit lessons
```

### Editing content
Lessons are plain JavaScript files following `docs/CONTENT_GUIDE.md`. After editing, run:

```bash
node tools/validate.js            # everything
node tools/validate.js l4-2       # one lesson
node tools/validate.js level:4    # one level
```

The validator executes every example, predict-the-output answer, bug fix and model solution
and fails if the stated output doesn't match what the code really prints.

---

## 7. Cloud sync (Firebase) and publishing on Netlify

### Firebase (already set up for this project)
- **Authentication:** Email/Password, one family account, **new sign-ups switched off**
  (Authentication → Settings → User actions).
- **Firestore:** production mode, rules from [`firestore.rules`](firestore.rules) — only the
  signed-in account can read or write its own data.
- The web config lives in `js/core/firebase-config.js`. It is not a secret.

**Sign in on each device:** Teacher mode → Settings → *☁️ Cloud sync* → *Sign in*
(or the link under the profile cards / in the first-run setup box). It stays signed in.
Forgot the password? Use *Forgot password?* in the sign-in box.

Cloud sync needs the site opened from a web address (Netlify or `localhost`), not by
double-clicking `index.html`.

### Publish on Netlify
Build a clean copy first (leaves out developer files):

```bash
node tools/build.js
```

This makes `dist/` and `dist.zip` (both ignored by git).

1. Go to **app.netlify.com/drop** and drag the **`dist`** folder (or `dist.zip`) onto the page
   (or: *Add new site → Import from Git*, pick the repo, leave the build command empty,
   publish directory `.`).
2. Note the address Netlify gives you, e.g. `my-academy.netlify.app`.
   You can rename it in *Site configuration → Change site name*.
3. In Firebase console → **Authentication → Settings → Authorized domains → Add domain**,
   add that address (without `https://`). Without this, sign-in fails.
4. Open the site, sign in, done. To update the site later, drag the folder again
   (or push to GitHub if you connected the repo).

`netlify.toml` hides developer files (`server/`, `tools/`, `docs/`, `CLAUDE.md`) from the
public site and adds basic security headers.

