# JS Academy — Content Guide (authoring contract)

Every lesson, project and level guide is a plain JavaScript file that registers data with the app.
The app renders everything from these files, so **the schema below is a hard contract**.
Run `node tools/validate.js <id>` after writing a file — it checks the schema **and runs your code**
to prove every expected output is correct. A file is only finished when it prints `✔`.

Reference lesson (copy its style and depth): `content/lessons/l2-1.js`.

---

## 1. Audience & voice

* Two beginners aged **11 and 13**. Assume zero prior programming knowledge.
* Simple, warm, confident **British English** in prose ("colour", "favourite", "maths"). Code keeps normal JS spelling (`color` in CSS).
* Short sentences. Explain **every technical word the first time it appears** (also list it in `keyTerms`).
* Always explain **WHY** and **HOW** code works, not just what to type.
* Fun, relatable examples: games, school, sport, pets, snacks, music, space, everyday life. Not babyish.
* Names in examples: use a varied, international mix (Maya, Leo, Zara, Sam, Amir, Priya, Noah, Lina, Tariq, Ella, Kofi, Mei…). Never real celebrities.
* Money: avoid currency symbols — use "coins" or plain numbers.
* Never use outdated syntax. Use `let`/`const` (never `var` except in the lesson that explains it), `===` not `==`, semicolons at the end of statements, 2-space indentation, double quotes for strings.

### Prerequisite discipline (very important)
Only use concepts already taught **before** the current lesson (see `js/data/syllabus.js` for the order).
Examples: Level 2 code may not use `if`, loops, functions or arrays. Level 3 may not use loops/functions/arrays.
Level 4 may not use functions/arrays. Level 5 may not use arrays/objects. Level 6 may not use objects.
Levels 1–8 may **not** use template literals (backticks), destructuring, spread, `map/filter/reduce` — join strings with `+`.
Arrow functions are allowed from lesson l5-7 onwards. DOM (`document`) only from Level 8. `forEach` only from l6-9.

## 2. Formatting inside text fields ("md-lite")

All prose strings support: `**bold**`, `*italic*`, `` `inline code` ``, line breaks with `\n`,
and simple bullet lists (lines starting with `- `). No HTML tags in prose — write `` `<h1>` `` in backticks instead.

## 3. Writing code inside the content files (escaping rules)

Code goes in **JavaScript template literals** (backticks). Inside them you MUST escape:

| You want the code to contain | Write in the file |
|---|---|
| a backtick `` ` `` | `` \` `` |
| `${` | `\${` |
| a backslash `\` (e.g. `"\n"` inside a JS string) | `\\` (so `"\\n"`) |

Code strings start straight after the backtick (no leading newline) and have no trailing newline.
The validator runs your code, so escaping mistakes are caught.

## 4. Console output format (what `example.output` must contain)

The app's console prints values like this (the validator uses the same formatter):

```
console.log("Score:", 10)          → Score: 10
console.log(["a", 1, true])        → ["a", 1, true]
console.log({ name: "Rex", age: 3 }) → { name: "Rex", age: 3 }
console.log([])  → []      console.log({}) → {}
console.log(null, undefined)       → null undefined
console.log(function greet(){})    → [Function: greet]
console.log(new Error("Oops"))     → Error: Oops
console.log("A\nB")                → two lines: A then B
```
Strings at the top level print without quotes; strings **inside** arrays/objects print with double quotes.
`console.error/warn/info` print the same way as `console.log`.

## 5. Lesson schema — `content/lessons/<id>.js`

```js
JSA.lesson({
  id: 'l2-1',                         // must match the file name and syllabus
  title: 'Variables: Labelled Boxes',
  objectives: ['…', '…'],             // ≥2 "By the end you can…" statements      (1. Learning objective)
  explanation: ['para', 'para', …],   // ≥2 short paragraphs, simple English     (2. Simple explanation)
  keyTerms: [{ term: 'variable', meaning: '…' }, …],   // ≥2 new words explained
  realLife: { emoji: '📦', title: '…', text: '…' },     // (3. Real-life example)
  visual: { type: 'boxes', caption: '…', … },           // (4. Visual) one object OR an array of them — see §8
  syntax: { code: 'let name = value;', notes: ['…'] },  // (5. Syntax) notes ≥1
  example: {                                            // (6. Code example)
    title: '…',
    code: `…`,
    output: `…`,           // (8. Expected output) EXACT console output (verified!)
    // optional:
    html: `…`, css: `…`,   // for DOM lessons (Level 8+): the page the code runs in
    dom: true,             // set when the example needs a web page (skips auto-run)
    verify: false,         // set when output is random/time-based/needs internet; then
    outputNote: '…'        //   output/outputNote describe what will happen instead
  },
  lineByLine: [{ code: 'let score = 0;', explain: '…' }, …],      // ≥3 (7. Line-by-line)
  mistakes: [{ title: '…', wrong: `…`, right: `…`, why: '…' }, …], // ≥2 (9. Common mistakes)
  teacher: {                                            // (10. Teacher's explanation) — shown in Teacher Mode only
    overview: 'What this lesson is really about and the "aha" to aim for.',
    script: ['Say: "…"', 'Show: …', 'Ask: …', 'Let them …'],  // ≥4 concrete steps, a script the teacher can read
    questionsToAsk: ['…', '…'],                         // ≥2 check-for-understanding questions (with expected answers in brackets)
    watchFor: ['misconception…'],                       // ≥1
    explorerTips: 'How to adapt for the Explorer path (slower, more visual, more analogies, more repetition).',
    challengerTips: 'How to stretch the Challenger path (faster, deeper, harder problems).'
  },
  explorer: { analogy: 'An extra, very concrete analogy / visual way of thinking (md-lite).' },
  challenger: { deeper: 'Going-deeper explanation for faster learners (md-lite).',
                code: `optional extra example`, output: `its exact output` },
  practice: [ …questions… ],          // (11. Practice) ≥5 track:'core' + ≥1 'explorer' + ≥1 'challenger'; ≥3 question types
  challenge: { …one harder question… }, // (12. Challenge) normally type 'code'; ≥2 hints
  // (13. Solutions) live inside each question: hints[], solution, solutionCode
  quiz: [ 5 × { q, code?, options: [4 strings], answer: index, explain, hint } ],  // (14. Mini quiz) vary answer positions!
  flashcards: [{ front: '…', back: '…' }, …],  // ≥3, used by spaced-repetition revision
  summary: ['…', '…', '…']                   // (15. Summary) ≥3 points
});
```

### Learning paths
* **Explorer path** (steadier pace, more visual): sees `explorer.analogy` + practice items with `track: 'explorer'`
  (smaller, confidence-building, repetition of the core idea).
* **Challenger path** (faster, deeper): sees `challenger.deeper` + practice items with `track: 'challenger'`
  (multi-step, trickier, "what if…" problems).
* Both see all `track: 'core'` items. Same core concepts for both — only depth/difficulty differ.

## 6. Question schema (practice items and `challenge`)

Common fields: `id` (unique in the lesson, e.g. `'p1'`), `type`, `track` (`core` default | `explorer` | `challenger`),
`q` (md-lite), `hints` (≥1, ≥2 for challenge — gentle → more specific; never just the answer),
`solution` (md-lite: the answer **and why**), optional `code`, optional `solutionCode`.

| type | extra fields | how it is checked |
|---|---|---|
| `mcq` | `options: []`, `answer: index` | auto |
| `tf` | `answer: true/false` | auto |
| `fill` | `code` containing `___` blanks, `blanks: [['let'], ['10', 'ten']]` (one array of accepted answers per blank), optional `output` (verified) | auto (quotes/spacing tolerant) |
| `predict` | `code`, `answer: 'exact output'` **or** `options: []` + `answer: index` (options are outputs) | auto — validator runs `code` and proves your answer |
| `error` (find the bug) | `code` (buggy), `options: []` + `answer: index` (which explanation is right), `solutionCode` (fixed, verified to run), optional `output` | auto |
| `code` (write the code) | `starter` (string, may be `''`), `solutionCode`, `check: { output: 'expected console output', tests: 'optional code appended after student code, e.g. console.log(add(2, 3));' }` | auto — student code + tests run in the sandbox; output compared line by line |
| `open` (explain in words) | — | student writes an answer, then sees `solution` as the model answer and self-marks; teacher can review |

Prefer auto-checkable types. For `code` questions **always add `check`** when the output is deterministic.
Use `dom: true` for questions that need a web page (Level 8+), `verify: false` for random/time/network output.

**DOM questions (Level 8+)** can still be auto-checked in the app: give the question an `html` field (body markup the
student's code runs against, optional `css`) and a `check` whose `tests` log the page state, e.g.
`tests: 'console.log(document.getElementById("title").textContent);'` with `output: 'Hello!'`.
The app really runs these in its sandbox; the Node validator can only syntax-check them (`dom: true`),
so trace them very carefully by hand. For click handlers, tests can simulate a click: `document.getElementById("btn").click();`.

## 7. Project schema — `content/lessons/<id>.js` for ids ending in `-p` and all `l10-*`

```js
JSA.project({
  id: 'l3-p', title: 'Theme Park Ride Checker', emoji: '🎢',
  difficulty: 'Starter' | 'Intermediate' | 'Advanced',
  story: 'A fun 2-3 sentence mission briefing.',
  objective: 'What the finished project does and what it practises.',
  concepts: ['if/else', 'logical operators', …],          // ≥2
  requirements: ['The program must …', …],                // ≥3 testable requirements
  steps: [{ title: '…', text: '…', code: `optional snippet` }, …],   // ≥4 step-by-step build instructions
  starter: { html: `…`, css: `…`, js: `…` },               // what students begin with (TODO comments guide them)
  hints: ['…', …],                                         // ≥3
  solution: { html: `…`, css: `…`, js: `…`, output: `…` }, // complete working solution
  explanation: [{ title: '…', text: '…', code: `optional` }, …],   // ≥3 — explain HOW the solution works
  mistakes: [{ title, wrong, right, why }, …],             // ≥2
  teacher: { overview, script[≥4], questionsToAsk[≥2], watchFor[≥1], explorerTips, challengerTips },
  explorer: { note: 'Simpler milestone/version for the Explorer path.' },
  challenger: { note: 'Extra feature/stretch for the Challenger path.' },
  extensions: ['…', …],                                   // ≥3 extension challenges
  quiz: [5 × { q, code?, options, answer, explain, hint }],
  flashcards: [{ front, back }],                           // optional, recommended 3
  summary: ['…', …],                                       // ≥3
  consoleOnly: true                                        // ONLY for console projects (Levels 1–7): the validator runs solution.js
});                                                        // and compares with solution.output (use verify:false if random)
```
* Level 1–7 projects are **console projects** (`consoleOnly: true`, html/css may be `''`).
* Level 8+ projects are web pages: `html` is the **body content only** (no `<html>`, `<head>`, `<script>` or `<link>` tags —
  the app injects the CSS and JS automatically). Keep CSS self-contained and kid-friendly.
* Starter code must parse (valid JS) even with TODOs.

## 8. Visual types (`visual`) — rendered as clean diagrams by the app

```js
{ type: 'boxes',   caption, items: [{ label: 'score', value: '10', note?: 'number' }] }          // labelled storage boxes
{ type: 'array',   caption, name?: 'snacks', items: ['"crisps"', '"apple"'], highlight?: 1 }      // boxes with index numbers under
{ type: 'object',  caption, name?: 'pet', props: [{ key: 'name', value: '"Rex"' }] }              // key/value card
{ type: 'flow',    caption, nodes: [{ kind: 'start'|'process'|'decision'|'io'|'end', text, yes?: '…', no?: '…' }] } // flowchart
{ type: 'tree',    caption, root: { label: 'html', children: [{ label: 'body', children: [] }] } } // DOM-style tree
{ type: 'steps',   caption, items: [{ title, text }] }                                            // numbered steps (≥2)
{ type: 'compare', caption, columns: [{ title, emoji?, points: ['…'] }] }                         // side-by-side (≥2)
{ type: 'table',   caption, headers: ['…'], rows: [['…']] }                                       // e.g. loop traces
{ type: 'nest',    caption, root: { label: 'Global scope', items?: ['let a'], children?: [ …same shape… ] } } // nested boxes (scope)
{ type: 'timeline',caption, events: [{ label: '0s', text: '…' }] }                                // async order of events (≥2)
{ type: 'cards',   caption, items: [{ emoji, title, text }] }                                     // picture cards (≥2)
```
Values shown in visuals are plain strings (write `'"Rex"'` if you want quotes shown).

## 9. Level guide — `content/levels/level-<n>.js`

```js
JSA.levelGuide(3, {
  overview: '…', whyItMatters: '…',
  goals: ['…'],                      // ≥3
  prerequisites: ['…'],              // ≥1
  keyVocabulary: [{ term, meaning }],// ≥4
  misconceptions: [{ myth, truth }], // ≥3
  pacing: { explorer: '…', challenger: '…' },
  unplugged: [{ title, text }],      // ≥2 screen-free activities (role-play, cards, paper)
  assessment: 'How to judge readiness for the next level.',
  revisionPlan: 'How to revise this level.',
  homeworkIdeas: ['…']               // ≥3
});
```

## 10. Quality checklist (every file)
- [ ] Every part filled — no placeholders, no "TODO" in prose, no lorem ipsum.
- [ ] Every code example works and its `output` is exact (validator proves it).
- [ ] Only concepts already taught are used.
- [ ] Practice: ≥5 core, ≥1 explorer, ≥1 challenger, ≥3 different types; every answer explained.
- [ ] Quiz: exactly 5, plausible wrong options, varied answer positions, each with `hint` + `explain`.
- [ ] Hints guide thinking and don't give the answer away.
- [ ] Examples are fresh — don't reuse the same scenario across lessons.
- [ ] `node tools/validate.js <id>` prints ✔.
