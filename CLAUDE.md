# CLAUDE.md — JS Academy

Project memory for Claude Code. Read this first. User-facing docs are in `README.md`; the
lesson-writing rules are in `docs/CONTENT_GUIDE.md` (that file is the contract for content).

## 1. What this project is

JS Academy is a self-contained, interactive **JavaScript course website for two beginner
students (ages 13 and 11)**. Their uncle teaches it over **6 months** and acts as the teacher.

- **Tech:** plain HTML5, CSS3 and vanilla JS. No framework, no build step, no npm dependencies.
- **Runs three ways:** opened directly as `index.html` (file://); published as a static site on
  **Netlify** (`netlify.toml`); or served by the optional zero-dependency Node server.
- **Data:** saved in browser `localStorage` first (offline-first). It does **not** sync on its
  own, and the app must never claim it does. Cross-device sync has two optional routes:
  - **Cloud sync (recommended):** Firebase Auth (one family email/password account) + Cloud
    Firestore. Firebase project `javascript-9b878`. See §8a.
  - **Home-network sync:** `server/server.js` on the LAN. See §8.
- **Status (Dec 2026):** feature-complete. All 105 lessons and projects plus 10 level guides are
  written and validated. Browser-tested on desktop, mobile, dark and light themes, and file://.

### The original brief (non-negotiables)

- Premium, modern, responsive UI in dark and light themes. No placeholders, broken buttons or
  empty pages.
- Every lesson has 15 parts:
  1. objective
  2. simple explanation
  3. real-life example
  4. visual
  5. syntax
  6. code example
  7. line-by-line explanation
  8. expected output
  9. common mistakes
  10. teacher's explanation
  11. 5 or more practice questions
  12. challenge
  13. solutions
  14. 5-question MCQ quiz
  15. summary
- The playground runs student code in a **sandbox**. Never use `eval`, and never run student
  code in the app's own page.
- Two learning paths cover the **same** concepts:
  - 🧭 **Explorer:** steadier, more visual, more repetition.
  - ⚡ **Challenger:** faster, harder.

  Path suggestions come from real performance, **never from age**.
- Teacher mode: progress for both students, assigning lessons and homework, custom questions,
  reviewing submissions, wrong answers, revision needs, and a guide for each level.
- Gamification: XP, ranks, badges, streaks, level awards.
- Revision: flashcards, retrying wrong answers, weak-topic recommendations, weekly revision.
- A 26-week timetable: 3 sessions a week of 45–60 minutes, plus 1 revision session a week.
- Final projects: calculator, quiz app, to-do list, number guessing, rock-paper-scissors,
  marks calculator, portfolio, browser game.
- Simple British English with real, verified code examples.

## 2. Commands

```bash
# Run (either)
open index.html                       # file:// works fully (classic scripts, no modules)
node server/server.js [port]          # http://localhost:8080 + LAN address; enables sync
PORT=9000 HOST=127.0.0.1 SYNC_KEY=word node server/server.js

# Validate content (run after ANY content edit)
node tools/validate.js                # everything (expect "✔ All 115 item(s) valid.")
node tools/validate.js l4-2 l4-3      # specific ids
node tools/validate.js level:4        # one level (lessons + project + guide)
node tools/validate.js --list-missing # which content files don't exist yet
node tools/validate.js --no-warn      # errors only

# Build for Netlify Drop
node tools/build.js                   # → dist/ and dist.zip

# Syntax-check app code
for f in js/**/*.js js/*.js server/server.js; do node --check "$f"; done
```

- **Node version:** the dev machine has **Node 16.20**, which has no global `fetch`. Use
  `curl` for API tests.
- **Preview config:** `.claude/launch.json` defines the `academy` preview, which runs
  `node server/server.js 8080`.

## 3. Architecture

Everything hangs off one global namespace, **`window.JSA`**. Files are **classic `<script>`s
loaded in order by `index.html`**, not ES modules, because modules break on file://.
**The order matters.**

```
js/core/format.js      JSA.format: console value formatter. Its factory source is ALSO injected
                       into the sandbox iframe, and module.exports serves the Node validator, so
                       app console output == validator output. Uses toString tags (cross-realm safe).
js/core/util.js        JSA.util: h() hyperscript, md()/inlineMd() "md-lite", dates (dayKey…), uid,
                       shuffle, debounce, hash (FNV, for PIN), download, icons. ALSO creates
                       JSA.pages = {} (must exist before page files load — see Gotchas).
js/data/syllabus.js    JSA.SYLLABUS (single source of truth for course order/ids/titles/minutes),
                       JSA.FINAL_PROJECTS, JSA.syllabus.{all,get,level,levelOf,order,next,prev,number}
js/core/content.js     Registry JSA.CONTENT {items, guides, failed}; JSA.lesson/project/levelGuide();
                       JSA.loadContent() injects content/lessons/<id>.js + content/levels/level-N.js;
                       getItem, getGuide, quizPool, practicePool, allFlashcards
js/core/store.js       JSA.store: all state + localStorage + events + progress API
js/core/game.js        JSA.game: RANKS, BADGES, stats(), weakTopics(), pathSuggestion(), dueCards(),
                       assignmentsFor(), dailyTasks(), checkBadges(), streakInfo()
js/core/merge.js       mergeState/keepLocal: shared by browser sync and Node server (UMD)
js/core/sync.js        JSA.sync: optional push/pull to /api/state (home server)
js/core/firebase-config.js  JSA.FIREBASE_CONFIG (public web config, not a secret; null = hide cloud)
js/core/cloud.js       JSA.cloud: Firebase sign-in + Firestore sync; loads the Firebase compat SDK
                       from gstatic ON DEMAND (only after a sign-in on this device)
js/components/editor.js    JSA.Editor (textarea-over-<pre> highlighter), JSA.highlight, JSA.codeBlock
js/components/sandbox.js   JSA.Sandbox, JSA.runHeadless, JSA.friendlyError, JSA.loopProtect,
                           JSA.settleFor, JSA.sandboxStorage
js/components/ui.js        JSA.ui: toast, modal, confirm, ring, bar, levelChip, statusDot, empty,
                           pathPill, ConsoleView, Runner (editable runnable code block)
js/components/visuals.js   JSA.renderVisual(v) — 11 diagram types
js/components/questions.js JSA.Q: render(q, ctx), fromQuiz, runAssessment, compareOutput, TYPE_LABEL
js/data/schedule.js    JSA.SCHEDULE (26 weeks × 3 sessions, months, revision, homework, evaluate)
js/data/examples.js    JSA.EXAMPLES (30 playground examples, by level/category)
js/pages/*.js          One page each, registered as JSA.pages.<name> = { render(el, params, query) }
                       render may return a cleanup function.
js/app.js              Boot: theme, load store, loadContent, shell (sidebar/topbar), hash router,
                       XP/badge/rank toasts, debounced checkBadges + chrome refresh on 'change'.
```

### Routes (hash router in `app.js`)

| Hash | Page file | Notes |
|---|---|---|
| `#/profiles` | profiles.js | profile picker + first-run setup wizard |
| `#/` | dashboard.js | teacher is redirected to `#/teacher` |
| `#/learn`, `#/learn/level/N` | curriculum.js | |
| `#/lesson/<id>[/<stage>]` | lesson.js | lesson stages `learn,code,practice,quiz,summary`; project stages `brief,build,solution,quiz,finish`; `teacher` tab in Teacher mode |
| `#/playground[/open\|/example/<id>\|/project/<id>]` | playground.js | defines `JSA.openInPlayground({title,html,css,js})` |
| `#/practice[/mixed\|/predict\|/bugs\|/level/N]` | practice.js | defines `JSA.buildTest`, `JSA.startTest`, `JSA.doneIds` |
| `#/revision[/flashcards\|/wrong\|/weekly]` | revision.js | defines `JSA.questionByKey` |
| `#/homework[/<assignmentId>]` | homework.js | defines `JSA.itemQuestion`, `JSA.reviewOf` |
| `#/projects`, `#/achievements` | projects.js | |
| `#/schedule`, `#/guides[/N]` | schedule.js | teacher only |
| `#/teacher[/students/<sid>\|/assign\|/questions\|/submissions]` | teacher.js | teacher only; defines `JSA.teacherPendingCount` |
| `#/settings` | settings.js | teacher only |

- **Page access:** `TEACHER_ONLY` and `STUDENT_ONLY` in `app.js` control which pages each role
  can open. In Teacher mode, student pages use "view as" (`store.setViewAs`).
- **Useful globals:** `JSA.go(hash)` (re-routes even when the hash hasn't changed),
  `JSA.rerender()`, `JSA.setTitle()`, `JSA.refreshChrome()`, `JSA.switchTo(id)` and
  `JSA.requestTeacher(cb)` (asks for the PIN).

## 4. Data model (`localStorage` key `jsacademy.v1`)

```js
{
  version: 1, firstRun, active: 's1'|'s2'|'teacher'|null, updatedAt,
  settings: { theme:'system'|'dark'|'light', pinHash, courseStart:'YYYY-MM-DD', lockLessons,
              syncEnabled, syncUrl, syncKey },
  students: { s1:{id,name,age,avatar,path:'explorer'|'challenger'}, s2:{…} },
  progress: { s1: {                       // newProgress() in store.js
      xp, updatedAt,
      lessons:   { id: { status:'started'|'completed', stage, maxStage, startedAt, completedAt, visits, lastVisit,
                         quiz:{best,last,attempts,history[],wrong[]} } },
      answers:   { key: { correct:true|false|null, pending, attempts, wrongCount, hintsUsed, revealed,
                          firstTry, answer, type, lessonId, track, at } },
      badges:{id:ts}, activity:{'YYYY-MM-DD':{xp,lessons,quizzes,flash,practice,retries,challenges,runs}},
      flashcards:{ key:{box 1-5, due, seen} }, tests:{ testId:{best,last,attempts,at} },
      projects:{ id:{status, code:{html,css,js}, reqs:{i:bool}, hintsShown, solutionUnlocked, savedAt} },
      homework:{ assignmentId:{status:'submitted'|'reviewed', submittedAt, answers:{text,code,results}} },
      snippets:[{id,title,html,css,js,at}], counters:{runs,flashReviews,bugFixes,challenges,noHintCode,
      homeworkSubmitted,perfectQuizzes,goodQuizzes,comeback}, events:[…feed], unlocked:{id:true} } },
  teacher: { assignments:[…], questions:[…custom], reviews:{ 'sid:aid' | 'sid:answerKey': {verdict:'great'|'ok'|'redo', feedback, at} },
             notes:{sid:text}, weeksDone:{week:bool}, updatedAt }
}
```

### Answer keys

| Key | What it records |
|---|---|
| `<lessonId>:<qid>` | practice question |
| `<lessonId>:quizN` | lesson quiz question |
| `<lessonId>:<challengeId or 'challenge'>` | lesson challenge |
| `custom:<qid>` | teacher's own question |
| `hw:<assignmentId>:<itemKey>` | homework question |

### Assignments

- **Lesson:** `{id, type:'lesson', lessonId, title, students[], due, createdAt}`.
- **Homework:** `{id, type:'homework', title, instructions, items:[{key}], task,
  taskType:'code'|'text', starter, students[], due, createdAt}`.

### Other storage

- **Sandbox storage:** each student gets a separate key, `jsacademy.sandbox.<sid>`, used by the
  Local Storage lessons.
- **Playground draft:** `jsacademy.pgdraft.<sid|teacher>`.
- **Cloud keys:** `jsacademy.cloud` ('1' while this device is signed in), `jsacademy.cloudbase.<uid>`
  (hash of each record as last synced — the merge "base"), `jsacademy.v1.before-cloud` (automatic
  copy of local state taken before this device's first cloud merge).
- **Store events:** `change` (with `{sid}`, or `{remote:true}` after sync), `xp`, `badge`,
  `rank`, `lesson-complete`, `profile`, `storage-error`, `sync-status`, `cloud-status`.
- **Saving:** use `store.commit(sid)` (debounced save plus a change event), or
  `store.teacherCommit()` for teacher data. Never write to localStorage directly.

## 5. Game rules (`store.js` / `game.js`)

### XP

| Action | XP |
|---|---|
| Lesson completed | 40 |
| Project completed | 120 |
| Quiz, first attempt | score ÷ 2 |
| Quiz, later attempts | improvement ÷ 2 |
| Practice answer (core or Explorer) | 8 |
| Practice answer (Challenger) | 12 |
| First try with no hints | +2 on top |
| Challenge solved | 25 |
| Homework submitted | 30 |
| Homework question | 10 |
| Flashcard reviewed | 1 |
| Badge earned | its own bonus |

### Scoring and progress

- **Quiz and test scoring:** right first time = 1 point, right on the second try = ½ point.
  After a miss, a hint appears before the second try.
- **Lesson status:** a lesson with a quiz best below 60% counts as "review" (completed, but
  needs revision).
- **Streaks:** one missed day per week is forgiven.
- **Ranks (10):**

  | XP | Rank |
  |---|---|
  | 0 | Rookie Coder |
  | 250 | Apprentice |
  | 700 | Code Cadet |
  | 1400 | Script Scout |
  | 2400 | Bug Buster |
  | 3600 | Logic Knight |
  | 5000 | Function Wizard |
  | 7000 | DOM Ranger |
  | 9500 | Code Captain |
  | 12500 | JavaScript Hero |

- **Badges (26)**, by id:
  - **Getting started:** first-code, first-steps
  - **Level completion:** js-explorer, variable-master, decision-maker, loop-champion,
    function-expert, array-ace, object-architect, dom-developer, modern-js
  - **Projects and course:** project-builder, master-builder, graduate
  - **Quizzes and challenges:** perfect-score, quiz-whiz, bug-hunter, challenge-crusher,
    independent, comeback
  - **Streaks:** streak-3, streak-7, streak-30
  - **Other:** memory-master, homework-hero, tinkerer
- **Flashcards (Leitner):** a card in box `b` comes back after `[0,1,2,4,8,16][b]` days.
  Knowing it moves it up a box; missing it sends it back to box 1.
- **Lesson unlocking:** a lesson opens when the previous one is completed, OR the teacher
  unlocked it, OR it is assigned, OR it was already started. The teacher can switch locking
  off in Settings.
- **Path suggestion:** uses quiz averages and first-try accuracy over the student's recent
  lessons.
- **Weak topics:** come from low quiz scores, wrong answers and unfinished lessons.

## 6. Sandbox (security-critical — don't weaken)

- **Isolation:** student code runs in a fresh `<iframe sandbox="allow-scripts allow-modals
  allow-forms" srcdoc=…>` **without `allow-same-origin`**. This gives it an opaque origin, so it
  can't reach the app's storage or page.
- **Messages:** the iframe talks to the app only through `postMessage({__jsa: token, …})`. The
  app checks the one-time token **and** that `e.source` is that iframe's window.
- **Injected bridge (`bridgeSource`):**
  - console override, including `table` and `clear`
  - error and unhandled-rejection capture
  - `localStorage`/`sessionStorage` stand-ins, persisted per student by the parent
  - `alert` logging
  - wrappers around `setTimeout`/`clearTimeout`/`fetch` that count pending timers and send
    `idle`
  - `__jsaDone`
- **Loop protection:** `loopProtect` inserts `__jsaLoop()` after loop `{`. It throws
  `RangeError("JSA_LOOP…")` after about 2.5 seconds of one synchronous task.
- **Line numbers:** error lines are mapped back to the student's code using `meta.offset`.
- **`runHeadless(src,{settle,timeout})`** is used for auto-checking:
  - It finishes on the `idle` signal (no timers pending).
  - If timers are still pending at `done`, it waits up to about 10 seconds.
  - Otherwise it waits `settle` milliseconds (from `settleFor(code)`).
- **Hidden check frames:** the iframe for hidden checks must stay **on-screen** (2px, opacity
  0.01). Off-screen iframes get their timers throttled, which made async checks fail.

## 7. Content system

- **Files:**
  - Lessons and projects: `content/lessons/<id>.js`, calling `JSA.lesson({...})` or
    `JSA.project({...})`.
  - Level guides: `content/levels/level-N.js`, calling `JSA.levelGuide(N, {...})`.
- **Item ids:** ids come from `js/data/syllabus.js`; follow its order.
  - Lessons: `l<level>-<n>`, for example `l3-4`.
  - Level projects: `l<level>-p`.
  - Level 10: all 12 items are projects, `l10-1` … `l10-12`.
- **Rules:** the full schema and writing rules are in **docs/CONTENT_GUIDE.md**: voice,
  British English, md-lite, escaping (`` \` ``, `\${`, `\\` inside template literals), console
  output format, question types and the quality checklist.
- **Prerequisite discipline:** never use a concept before the lesson that teaches it:

  | Concept | First allowed in |
  |---|---|
  | `if` | Level 3 |
  | loops | Level 4 |
  | functions | Level 5 |
  | arrow functions | l5-7 |
  | arrays | Level 6 |
  | `forEach` | l6-9 |
  | objects | Level 7 |
  | DOM | Level 8 |
  | template literals | l9-1 |
  | `map`/`filter` | l9-6 |
  | `reduce` | l9-7 |

  Level 1 is `console.log` only.
- **Question types:** `mcq`, `tf`, `fill` (`___` + `blanks`), `predict`, `error`, `code`
  (`starter`, `solutionCode`, `check:{output, tests}`), `open` (self-marked, teacher reviews).
  - DOM questions provide `html` and use `check.tests` to log the page state.
  - `verify:false` marks random, time-dependent or network output.
- **What the validator does:** it runs examples, predict answers, bug fixes and model solutions
  in a Node `vm` with fake timers, so stated outputs are proven. It can only **syntax-check**
  DOM and web-project code. Those were checked in the browser: see §9.

### Size

- **Content:** 105 items: 84 lessons and 21 projects (9 level projects `l1-p`…`l9-p` + 12 Level 10
  projects). Lessons and projects total about 3 MB.
- **Levels:** 1 Programming Foundations · 2 Fundamentals · 3 Decisions · 4 Loops ·
  5 Functions · 6 Arrays · 7 Objects · 8 DOM · 9 Modern JS · 10 Projects.
- **Level projects:** Robot Introduction, Snack Shop Bill, Theme Park Ride Checker, Times Table
  Trainer, Game Score Toolkit ("Space Dash"), Playlist Manager, Football Card Collection,
  Interactive Scoreboard, Movie Night Picker.
- **Level 10:** Counter, Digital Clock, Calculator (no `eval`), Number Guessing,
  Rock-Paper-Scissors, Password Generator, To-Do, Quiz App, Weather App (Open-Meteo, no key),
  Portfolio, Star Catcher game, Final Capstone: Student Marks Calculator.
- **Supporting data:** `js/data/schedule.js` (26 weeks) and `js/data/examples.js`
  (30 examples).

### Pacing in the timetable

| Level | Weeks |
|---|---|
| 1 | 1–2 |
| 2 | 3–5 |
| 3 | 6–8 |
| 4 | 8–10 |
| 5 | 10–13 |
| 6 | 13–15 |
| 7 | 15–17 |
| 8 | 17–20 |
| 9 | 20–23 |
| 10 | 23–26 |

The final session (capstone plus show-and-tell) runs about 90 minutes.

## 8. Sync server (`server/server.js`)

- **What it does:**
  - Serves static files and the API `GET`/`PUT /api/state`.
  - Stores state in `server/data/state.json`, written atomically.
  - Optional `SYNC_KEY` is sent in the `X-Sync-Key` header.
  - Request body limit is 5 MB.
- **Blocked paths:** returns 404 for path traversal, for `server/`, `tools/` and `.git/`, and
  for dotfiles.
- **Merge rules (`merge.js`):**
  - Each student's `progress` is taken whole from the side with the newer per-student
    `updatedAt`.
  - `teacher` comes from the side with the newer `teacher.updatedAt`.
  - Profiles are a union of both sides.
  - Device-local settings (`theme`, `syncEnabled`, `syncUrl`, `syncKey`) and `active` are kept
    from this device.
- **Client sync:** pushes 1.5 s after a save, pulls every 30 s and when the tab regains focus.
  `replaceState` sends `change{remote:true}`, which re-renders the page.
- **Intended use:** a trusted home network only. It is not hardened for the public internet.

## 8a. Cloud sync (`js/core/cloud.js`, Firebase)

- **Firebase project:** `javascript-9b878` (Spark free plan). Console setup done by the owner:
  - Authentication → Email/Password ON; one family user created; **sign-up disabled**
    (Settings → User actions), so new accounts can't be made from the browser
    (`auth/admin-restricted-operation`).
  - Firestore (Standard, production mode) with the rules in **`firestore.rules`**: only
    `request.auth.uid == uid` may touch `academies/{uid}/**`; everything else denied.
  - Authorized domains: `localhost` by default — **the Netlify domain must be added** or sign-in
    fails with `auth/unauthorized-domain` (the app shows a message saying exactly this).
- **Layout:** `academies/{uid}/docs/{meta | teacher | p-<sid>}`, each `{ json: <string>, ts, savedAt }`.
  JSON strings avoid Firestore type limits (nested arrays, undefined) and keep each record well
  under the 1 MiB doc limit (the app refuses to write a record > 900 KB and says so).
  `meta` = version + students + settings minus `LOCAL_ONLY`.
- **Merge (three-way per record):** base = hash of the record this device last synced.
  Only one side changed → it wins. Both changed → newer `ts` wins (`ts` = progress.updatedAt /
  teacher.updatedAt / state.updatedAt for meta). **First sync on a device:** cloud's `meta`
  wins, other records → newer `ts`. Cloud empty → upload everything.
- **Flow:** `onSnapshot` listener (real-time) → `reconcile()`; local saves → `store.saveNow` →
  `JSA.cloud.schedulePush()` (1.5 s debounce) → `reconcile()` → batch write of changed records.
  Taking remote data calls `store.replaceState` (emits `change{remote:true}`, page re-renders,
  no push loop).
- **UI:** Settings → "☁️ Cloud sync"; profiles page footer link; first-run wizard has
  "Sign in to cloud sync instead". Sign-in dialog has "Forgot password?" (reset email).
- **file://:** cloud is unavailable (Firebase Auth needs a web origin); the app says so.
- **Testing without the password:** Claude must not type the owner's real password. Test the
  merge logic with the fake backend: `JSA.cloud._test.attach({listen, write}, {uid, email})`
  then edit fake remote docs and call the listener (see §9). Check the live project without
  signing in: an unauthenticated Firestore read/write must return `permission-denied`.

## 8b. Netlify hosting (`netlify.toml`)

- Static site, no build: publish directory `.`; `404.html` is the not-found page.
- Redirect rules return 404 for `/server/*`, `/tools/*`, `/docs/*`, `/.claude/*`, `/CLAUDE.md`,
  `/firestore.rules`. Basic security headers; `*.js` is `must-revalidate` so redeploys show at once.
- **No Content-Security-Policy on purpose:** sandbox iframes use `srcdoc` with inline scripts and
  inherit the parent's CSP, so a strict CSP would break the playground.
- **Build:** `node tools/build.js` → `dist/` + `dist.zip` (copies index.html, 404.html, README.md,
  netlify.toml, css/, js/, content/; checks every script in index.html exists). Both git-ignored.
- Deploy: drag `dist/` onto app.netlify.com/drop, or connect the GitHub repo (no build command).
  After the first deploy, add `<site>.netlify.app` to Firebase → Authentication → Authorized domains.

## 9. Testing procedure (what "done" means)

1. **Content:** `node tools/validate.js` shows ✔ for all items.
2. **App code:** `node --check` passes on every JS file.
3. **Browser:** start the `academy` preview, then in the page console:
   - **Every lesson stage renders:** loop over `JSA.syllabus.all()` and all stages, and check
     that no page shows "Something went wrong showing this page".
   - **Every check really passes in the sandbox:** for every `code` question with `check` and
     every non-DOM lesson example, run
     `await JSA.runHeadless({html,css,js:solutionCode,tests},{})` and confirm
     `JSA.Q.compareOutput(expected, r.text).ok`. The last run gave 337/338. The one difference
     is the l9-10 visit counter, which persists between runs on purpose; its `outputNote`
     explains this.
   - **Flows:** profile setup, lesson locking, quiz (90% for 4 right + 1 on the second try),
     completing a lesson, homework assign → submit → review, question bank code question, PIN,
     the playground's friendly errors and infinite-loop stop, mobile nav, dark and light
     themes.
4. **file://:** check with headless Chrome:
   `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new
   --virtual-time-budget=8000 --dump-dom file://$PWD/index.html`.
   The in-app browser pane can't run file:// pages.
5. **Server:** test with `curl` (Node 16 has no fetch): merge across two "devices", bad JSON
   returns 400, traversal returns 404.
6. **Cloud:** with the fake backend, check: empty cloud → uploads meta/teacher/p-s1/p-s2;
   remote change to one student → adopted, other untouched, nothing re-pushed; concurrent
   edits to different students → both kept; same student both sides → newer wins; remote
   rename while local works on progress → rename kept; fresh device → adopts cloud, backup
   key written. Last run: all passed. Live project: unauthenticated read/write →
   `permission-denied`, anonymous sign-in → `auth/admin-restricted-operation`.
7. **Clean up:** remove test data (`localStorage` keys starting `jsacademy`) and any
   `server/data/state.json`.

## 10. Gotchas & lessons learned

- **Page registration:** `JSA.pages` must be created in `util.js`, before any page file loads.
  When `app.js` created it, every page crashed on load.
- **Re-routing:** `location.hash = sameHash` doesn't re-route; use `JSA.go()`. The lesson page
  uses `history.replaceState` to record the current stage.
- **Async checks:** off-screen sandbox iframes throttle timers, so async checks finished too
  early (see §6). The pending-timer `idle` signal fixed it.
- **Browser globals:** avoid top-level variables named `name`, `top`, `history` and similar in
  examples, because they clash with browser globals in the sandbox. Content writers followed
  this rule.
- **Method names:** functions assigned as `obj.x = function(){}` print as
  `[Function: (anonymous)]`. Use named methods.
- **Formatter output:** top-level strings print without quotes, nested strings in double
  quotes, objects as `{ a: 1 }`. Keep `format.js`, the sandbox and the validator identical.
- **Mobile:** the sidebar needs a `z-index` (40) above the scrim (35).
- **Multi-line answer options:** predict options containing `\n` are shown with
  `.option .otext { white-space: pre-wrap }`.
- **Backup import:** `store.importData` throws on invalid input, so callers must use
  try/catch.
- **`settleFor(code)`** is only a fallback. The `idle` signal is what makes async checks
  reliable.
- **Teacher PIN:** an FNV hash in localStorage. It is an honesty lock, not real security; say so
  in the UI and docs.
- **Fonts:** Google Fonts are loaded online (Bricolage Grotesque, Atkinson Hyperlegible,
  JetBrains Mono) with system fallbacks, so the app works offline without them.

## 11. Design system (`css/styles.css`)

- **Style:** a "coder's notebook" look. Graph-paper background; ink-navy dark theme (default)
  and warm-paper light theme, set through `:root[data-theme]`; JS-yellow accent. Code areas are
  always dark.
- **Responsive breakpoints:** 1180, 1024 and 760 px. Respects reduced motion, with print
  styles.
- **Component class names:**
  - Layout: `card`, `grid-2/3/4/auto`, `stack`
  - Buttons: `btn btn-primary|ghost|soft|success|danger|sm|lg|icon`
  - Labels: `pill <colour>`, `callout <colour>`
  - Lists and tabs: `task`, `tabs/tab`, `disclosure`
  - Questions: `q-card`, `option`
  - Code: `console`, `runner`, `editor`
  - Gamification: `flashcard` (+ `.face.front/.back`), `leitner .box`, `badge-tile`, `rank`,
    `heatmap`, `matrix`
  - Timetable: `week-card`, `session`
- **When adding UI:** reuse these classes. Don't add a framework.

## 12. Conventions for future work

- **Course data:** keep `syllabus.js` as the single source of truth. To add a lesson:
  1. Add it to the syllabus.
  2. Write `content/lessons/<id>.js` following CONTENT_GUIDE.md.
  3. Run the validator.
  4. The schedule check expects every id exactly once, in order: update
     `js/data/schedule.js`.
- **Saving state:** go through `JSA.store`, and emit/commit after changes.
- **Pages:** each page is a `JSA.pages.<name>.render(el, params, query)` that builds DOM with
  `JSA.util.h`. Return a cleanup function if it starts a sandbox or timers (Runner/Sandbox:
  call `.destroy()`/`.stop()`).
- **Text:** British English, kid-friendly, explain every technical word.
- **Never** add `eval`/`new Function` to the app, and never give the sandbox `allow-same-origin`.
  Never claim localStorage syncs.
- **Before calling work done:** run the testing procedure in §9.

## 13. Repository / handover

- **Not yet a git repo.** `.gitignore` excludes `server/data/` (live progress — contains the
  students' names and answers), `.claude/settings.local.json`, OS/editor junk and `*.original.md`.
  Commit `.claude/launch.json` (preview config) and this file.
- **Never commit** `server/data/state.json` or exported backup `.json` files: they hold the
  children's personal progress data.
- `server/server.js` creates `server/data/` itself; `assets/` is empty and unused.
- **On a new machine:** nothing to install. Open `index.html`, or install Node ≥14 and run the
  server. Run `node tools/validate.js` to confirm the copy is intact (115 items).
- **Hosting publicly:** Netlify (see §8b). Cloud sync works there once the domain is authorized
  in Firebase. Do NOT expose `server/server.js` to the internet.
- **Firebase web config** in `js/core/firebase-config.js` is safe to commit (it is public by
  design). Never commit the family account's password or any service-account key.

## 14. Ideas / known limitations (not done)

- **Sync:** last-writer-wins for each whole student record (home server and cloud). Simultaneous
  edits to the **same** student on two devices can lose the older device's changes. Cloud writes
  aren't transactional, so two devices pushing the same record at the same instant → last write
  wins.
- **Teacher data:** reviews and assignments sync as one block (newest wins).
- **Not built:** per-student accounts (one family account covers everything); the teacher PIN
  is still only an honesty lock.
- **Possible extras:** a printable report card, a parent view, more playground examples, and
  translations.
