#!/usr/bin/env node
/* =====================================================================
   JS Academy content validator
   ---------------------------------------------------------------------
   Checks every lesson / project / level-guide file against the content
   schema (docs/CONTENT_GUIDE.md) AND actually runs the code examples to
   prove the expected outputs are correct.

   Usage:
     node tools/validate.js                 # everything
     node tools/validate.js l2-1 l2-2       # specific lessons/projects
     node tools/validate.js level:3         # one level (lessons + guide)
     node tools/validate.js --list-missing  # which files don't exist yet
   ===================================================================== */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const fmt = require(path.join(ROOT, 'js/core/format.js'));

/* ---------- syllabus ---------- */
function loadSyllabus() {
  const sb = { window: {} };
  vm.createContext(sb);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/data/syllabus.js'), 'utf8'), sb);
  return sb.window.JSA;
}
const JSA_SYL = loadSyllabus();
const ALL = JSA_SYL.syllabus.all();
const BY_ID = Object.fromEntries(ALL.map((x) => [x.id, x]));

/* ---------- code runner with fake timers ---------- */
let currentRun = null;
process.on('unhandledRejection', (reason) => {
  if (currentRun) currentRun.errors.push('Unhandled promise rejection: ' + fmt.formatValue(reason));
});

function makeStorage() {
  const data = new Map();
  return {
    getItem: (k) => (data.has(String(k)) ? data.get(String(k)) : null),
    setItem: (k, v) => { data.set(String(k), String(v)); },
    removeItem: (k) => { data.delete(String(k)); },
    clear: () => data.clear(),
    key: (i) => Array.from(data.keys())[i] ?? null,
    get length() { return data.size; }
  };
}

async function runCode(code) {
  const run = { lines: [], errors: [] };
  currentRun = run;
  const timers = [];
  let now = 0;
  let seq = 0;
  let fired = 0;
  const log = (...a) => run.lines.push(fmt.formatArgs(a));
  const cons = { log, info: log, warn: log, error: log, debug: log, table: log, clear() {} };
  const blocked = (name) => () => { throw new Error(name + '() cannot be verified automatically — set verify: false'); };
  const ctx = {
    console: cons,
    setTimeout: (fn, ms, ...args) => { const id = ++seq; timers.push({ id, at: now + Math.max(0, Number(ms) || 0), fn, args, every: 0, seq: id }); return id; },
    setInterval: (fn, ms, ...args) => { const id = ++seq; const every = Math.max(1, Number(ms) || 1); timers.push({ id, at: now + every, fn, args, every, seq: id }); return id; },
    clearTimeout: (id) => { const i = timers.findIndex((t) => t.id === id); if (i >= 0) timers.splice(i, 1); },
    clearInterval: (id) => { const i = timers.findIndex((t) => t.id === id); if (i >= 0) timers.splice(i, 1); },
    queueMicrotask: (fn) => queueMicrotask(fn),
    localStorage: makeStorage(),
    alert: blocked('alert'), prompt: blocked('prompt'), confirm: blocked('confirm'),
    fetch: blocked('fetch')
  };
  ctx.globalThis = ctx;
  ctx.window = ctx;
  vm.createContext(ctx);
  const flush = () => new Promise((r) => setImmediate(r));
  try {
    vm.runInContext(code, ctx, { timeout: 3000, filename: 'student.js' });
  } catch (e) {
    run.errors.push(errText(e));
  }
  for (let i = 0; i < 5; i++) await flush();
  while (timers.length && fired < 400) {
    timers.sort((a, b) => a.at - b.at || a.seq - b.seq);
    const t = timers.shift();
    now = t.at;
    fired++;
    if (t.every) { t.at = now + t.every; t.seq = ++seq; timers.push(t); }
    try { t.fn(...t.args); } catch (e) { run.errors.push(errText(e)); }
    for (let i = 0; i < 5; i++) await flush();
  }
  currentRun = null;
  return run;
}
function errText(e) {
  if (e && typeof e === 'object' && 'message' in e) return (e.name || 'Error') + ': ' + e.message;
  return String(e);
}
const norm = (s) => String(s == null ? '' : s).replace(/\r/g, '').split('\n').map((l) => l.replace(/\s+$/, '')).join('\n').trim();

function syntaxOk(code, label, errs) {
  try { new vm.Script(code, { filename: label }); return true; } catch (e) { errs.push(label + ' has a SYNTAX ERROR: ' + e.message); return false; }
}
function looksDom(code, extra) {
  return !!extra || /\bdocument\b|\bwindow\.(addEventListener|onload)|\bfetch\s*\(|\bprompt\s*\(|\balert\s*\(|\bconfirm\s*\(/.test(code || '');
}

/* ---------- schema helpers ---------- */
const isStr = (v) => typeof v === 'string' && v.trim().length > 0;
const isArr = (v, min = 1) => Array.isArray(v) && v.length >= min;
const QTYPES = ['mcq', 'tf', 'fill', 'predict', 'error', 'code', 'open'];
const VISUALS = {
  boxes: (v) => isArr(v.items) && v.items.every((i) => isStr(i.label) && i.value !== undefined),
  array: (v) => isArr(v.items),
  object: (v) => isArr(v.props) && v.props.every((p) => isStr(p.key) && p.value !== undefined),
  flow: (v) => isArr(v.nodes, 2) && v.nodes.every((n) => ['start', 'process', 'decision', 'io', 'end'].includes(n.kind) && isStr(n.text)),
  tree: (v) => v.root && isStr(v.root.label),
  steps: (v) => isArr(v.items, 2) && v.items.every((i) => isStr(i.title) && isStr(i.text)),
  compare: (v) => isArr(v.columns, 2) && v.columns.every((c) => isStr(c.title) && isArr(c.points)),
  table: (v) => isArr(v.headers) && isArr(v.rows) && v.rows.every((r) => Array.isArray(r)),
  nest: (v) => v.root && isStr(v.root.label),
  timeline: (v) => isArr(v.events, 2) && v.events.every((e) => isStr(e.label) && isStr(e.text)),
  cards: (v) => isArr(v.items, 2) && v.items.every((i) => isStr(i.title) && isStr(i.text))
};

function checkVisual(v, where, errs) {
  const list = Array.isArray(v) ? v : [v];
  if (!list.length) errs.push(where + ': visual missing');
  list.forEach((vis, i) => {
    if (!vis || !VISUALS[vis.type]) { errs.push(where + '[' + i + ']: unknown visual type "' + (vis && vis.type) + '"'); return; }
    if (!VISUALS[vis.type](vis)) errs.push(where + '[' + i + '] (' + vis.type + '): missing/invalid required fields');
  });
}

async function checkQuestion(q, where, errs, warns, ids) {
  if (!q || typeof q !== 'object') { errs.push(where + ': not an object'); return; }
  if (!isStr(q.id)) errs.push(where + ': missing id');
  else if (ids.has(q.id)) errs.push(where + ': duplicate id "' + q.id + '"');
  else ids.add(q.id);
  if (!QTYPES.includes(q.type)) { errs.push(where + ': bad type "' + q.type + '"'); return; }
  if (q.track && !['core', 'explorer', 'challenger'].includes(q.track)) errs.push(where + ': bad track');
  if (!isStr(q.q)) errs.push(where + ': missing q (question text)');
  if (!isArr(q.hints)) errs.push(where + ': needs at least 1 hint');
  if (!isStr(q.solution)) errs.push(where + ': missing solution explanation');
  const dom = q.dom || looksDom(q.code) || looksDom(q.solutionCode);
  switch (q.type) {
    case 'mcq':
      if (!isArr(q.options, 2)) errs.push(where + ': mcq needs options');
      if (!Number.isInteger(q.answer) || !q.options || q.answer < 0 || q.answer >= q.options.length) errs.push(where + ': mcq answer must be a valid option index');
      break;
    case 'tf':
      if (typeof q.answer !== 'boolean') errs.push(where + ': tf answer must be true/false');
      break;
    case 'fill': {
      if (!isStr(q.code)) { errs.push(where + ': fill needs code with ___ blanks'); break; }
      const n = (q.code.match(/___/g) || []).length;
      if (!n) errs.push(where + ': fill code has no ___ blanks');
      if (!Array.isArray(q.blanks) || q.blanks.length !== n || !q.blanks.every((b) => isArr(b) && b.every(isStr))) {
        errs.push(where + ': blanks must be an array with one array of accepted answers per ___ (found ' + n + ' blanks)');
        break;
      }
      let filled = q.code;
      q.blanks.forEach((b) => { filled = filled.replace('___', b[0]); });
      if (q.verify !== false && syntaxOk(filled, where + ' (filled code)', errs) && q.output !== undefined && !dom) {
        const r = await runCode(filled);
        if (r.errors.length) errs.push(where + ': filled code throws ' + r.errors[0]);
        else if (norm(r.lines.join('\n')) !== norm(q.output)) errs.push(where + ': filled code output mismatch.\n   expected: ' + JSON.stringify(norm(q.output)) + '\n   actual:   ' + JSON.stringify(norm(r.lines.join('\n'))));
      }
      break;
    }
    case 'predict': {
      if (!isStr(q.code)) { errs.push(where + ': predict needs code'); break; }
      let expected;
      if (Array.isArray(q.options)) {
        if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length) { errs.push(where + ': predict-with-options answer must be an index'); break; }
        expected = q.options[q.answer];
      } else {
        if (typeof q.answer !== 'string') { errs.push(where + ': predict answer must be the exact output string'); break; }
        expected = q.answer;
      }
      if (q.verify !== false && !dom) {
        const r = await runCode(q.code);
        if (r.errors.length && !q.expectError) errs.push(where + ': predict code throws ' + r.errors[0]);
        else if (!q.expectError && norm(r.lines.join('\n')) !== norm(expected)) errs.push(where + ': predict answer is WRONG.\n   answer: ' + JSON.stringify(norm(expected)) + '\n   actual: ' + JSON.stringify(norm(r.lines.join('\n'))));
      } else syntaxOk(q.code, where, errs);
      break;
    }
    case 'error':
      if (!isStr(q.code)) errs.push(where + ': error question needs the buggy code');
      if (!isArr(q.options, 2) || !Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length) errs.push(where + ': error question needs options + answer index');
      if (!isStr(q.solutionCode)) errs.push(where + ': error question needs solutionCode (the fixed code)');
      else if (q.verify !== false && !dom) {
        const r = await runCode(q.solutionCode);
        if (r.errors.length) errs.push(where + ': FIXED solutionCode still throws ' + r.errors[0]);
        if (q.output !== undefined && norm(r.lines.join('\n')) !== norm(q.output)) errs.push(where + ': fixed code output mismatch.\n   expected: ' + JSON.stringify(norm(q.output)) + '\n   actual:   ' + JSON.stringify(norm(r.lines.join('\n'))));
      } else syntaxOk(q.solutionCode, where + ' solutionCode', errs);
      break;
    case 'code':
      if (typeof q.starter !== 'string') errs.push(where + ': code question needs starter (string, may be "")');
      if (!isStr(q.solutionCode)) { errs.push(where + ': code question needs solutionCode'); break; }
      if (q.check) {
        if (!isStr(q.check.output)) { errs.push(where + ': check.output must be the expected console output'); break; }
        if (q.verify === false || dom || q.check.dom) { syntaxOk(q.solutionCode, where + ' solutionCode', errs); break; }
        const full = q.solutionCode + '\n' + (q.check.tests || '');
        const r = await runCode(full);
        if (r.errors.length) errs.push(where + ': solutionCode(+tests) throws ' + r.errors[0]);
        else if (norm(r.lines.join('\n')) !== norm(q.check.output)) errs.push(where + ': solutionCode output != check.output.\n   expected: ' + JSON.stringify(norm(q.check.output)) + '\n   actual:   ' + JSON.stringify(norm(r.lines.join('\n'))));
      } else {
        if (!dom && q.verify !== false) {
          const r = await runCode(q.solutionCode);
          if (r.errors.length) errs.push(where + ': solutionCode throws ' + r.errors[0]);
        } else syntaxOk(q.solutionCode, where + ' solutionCode', errs);
        if (q.track !== 'challenger' && !dom) warns.push(where + ': code question without check{} is self-marked — add check.output if the output is deterministic');
      }
      break;
    case 'open':
      break;
  }
}

async function checkExample(ex, where, errs) {
  if (!ex || !isStr(ex.code)) { errs.push(where + ': example.code missing'); return; }
  if (!isStr(ex.output)) errs.push(where + ': example.output missing (exact console output, or a description for DOM/random examples)');
  const dom = ex.dom || isStr(ex.html) || looksDom(ex.code);
  if (ex.verify === false || dom) { syntaxOk(ex.code, where + '.code', errs); return; }
  const r = await runCode(ex.code);
  if (r.errors.length) errs.push(where + ': example throws ' + r.errors[0]);
  else if (norm(r.lines.join('\n')) !== norm(ex.output)) errs.push(where + ': example.output does not match real output.\n   expected: ' + JSON.stringify(norm(ex.output)) + '\n   actual:   ' + JSON.stringify(norm(r.lines.join('\n'))));
}

function checkQuiz(quiz, where, errs) {
  if (!Array.isArray(quiz) || quiz.length !== 5) { errs.push(where + ': quiz must have exactly 5 questions'); return; }
  quiz.forEach((q, i) => {
    const w = where + '[' + i + ']';
    if (!isStr(q.q)) errs.push(w + ': missing q');
    if (!isArr(q.options, 3)) errs.push(w + ': needs 3-4 options');
    if (!Number.isInteger(q.answer) || !q.options || q.answer < 0 || q.answer >= q.options.length) errs.push(w + ': answer must be a valid index');
    if (!isStr(q.explain)) errs.push(w + ': missing explain');
    if (!isStr(q.hint)) errs.push(w + ': missing hint');
  });
  const answers = quiz.map((q) => q.answer);
  if (new Set(answers).size === 1) errs.push(where + ': all quiz answers use the same option position — vary them');
}

function checkTeacher(t, where, errs) {
  if (!t) { errs.push(where + ': teacher missing'); return; }
  if (!isStr(t.overview)) errs.push(where + '.overview missing');
  if (!isArr(t.script, 4)) errs.push(where + '.script needs ≥4 steps');
  if (!isArr(t.questionsToAsk, 2)) errs.push(where + '.questionsToAsk needs ≥2');
  if (!isArr(t.watchFor, 1)) errs.push(where + '.watchFor needs ≥1');
  if (!isStr(t.explorerTips)) errs.push(where + '.explorerTips missing');
  if (!isStr(t.challengerTips)) errs.push(where + '.challengerTips missing');
}

async function checkLesson(L, errs, warns) {
  const ids = new Set();
  if (!isStr(L.title)) errs.push('title missing');
  if (!isArr(L.objectives, 2)) errs.push('objectives needs ≥2');
  if (!isArr(L.explanation, 2)) errs.push('explanation needs ≥2 paragraphs');
  if (!isArr(L.keyTerms, 2) || !L.keyTerms.every((k) => isStr(k.term) && isStr(k.meaning))) errs.push('keyTerms needs ≥2 {term, meaning}');
  if (!L.realLife || !isStr(L.realLife.title) || !isStr(L.realLife.text)) errs.push('realLife {title, text} missing');
  checkVisual(L.visual, 'visual', errs);
  if (!L.syntax || !isStr(L.syntax.code)) errs.push('syntax.code missing');
  else if (!isArr(L.syntax.notes)) errs.push('syntax.notes needs ≥1');
  await checkExample(L.example, 'example', errs);
  if (!isArr(L.lineByLine, 3) || !L.lineByLine.every((x) => isStr(x.code) && isStr(x.explain))) errs.push('lineByLine needs ≥3 {code, explain}');
  if (!isArr(L.mistakes, 2) || !L.mistakes.every((m) => isStr(m.title) && isStr(m.wrong) && isStr(m.right) && isStr(m.why))) errs.push('mistakes needs ≥2 {title, wrong, right, why}');
  checkTeacher(L.teacher, 'teacher', errs);
  if (!L.explorer || !isStr(L.explorer.analogy)) errs.push('explorer.analogy missing');
  if (!L.challenger || !isStr(L.challenger.deeper)) errs.push('challenger.deeper missing');
  if (L.challenger && isStr(L.challenger.code) && L.challenger.output !== undefined) {
    await checkExample({ code: L.challenger.code, output: L.challenger.output, verify: L.challenger.verify }, 'challenger', errs);
  }
  if (!Array.isArray(L.practice)) errs.push('practice missing');
  else {
    const tr = (q) => q.track || 'core';
    const core = L.practice.filter((q) => tr(q) === 'core').length;
    const exp = L.practice.filter((q) => tr(q) === 'explorer').length;
    const ch = L.practice.filter((q) => tr(q) === 'challenger').length;
    if (core < 5) errs.push('practice needs ≥5 core questions (has ' + core + ')');
    if (exp < 1) errs.push('practice needs ≥1 explorer-track question');
    if (ch < 1) errs.push('practice needs ≥1 challenger-track question');
    const types = new Set(L.practice.map((q) => q.type));
    if (types.size < 3) errs.push('practice should use ≥3 different question types');
    for (let i = 0; i < L.practice.length; i++) await checkQuestion(L.practice[i], 'practice[' + i + ']', errs, warns, ids);
  }
  if (!L.challenge) errs.push('challenge missing');
  else {
    await checkQuestion(L.challenge, 'challenge', errs, warns, ids);
    if (!isArr(L.challenge.hints, 2)) errs.push('challenge needs ≥2 hints');
  }
  checkQuiz(L.quiz, 'quiz', errs);
  if (!isArr(L.flashcards, 3) || !L.flashcards.every((f) => isStr(f.front) && isStr(f.back))) errs.push('flashcards needs ≥3 {front, back}');
  if (!isArr(L.summary, 3)) errs.push('summary needs ≥3 points');
}

async function checkProject(P, errs, warns) {
  if (!isStr(P.title)) errs.push('title missing');
  if (!isStr(P.emoji)) errs.push('emoji missing');
  if (!['Starter', 'Intermediate', 'Advanced'].includes(P.difficulty)) errs.push('difficulty must be Starter | Intermediate | Advanced');
  if (!isStr(P.objective)) errs.push('objective missing');
  if (!isStr(P.story)) errs.push('story missing');
  if (!isArr(P.concepts, 2)) errs.push('concepts needs ≥2');
  if (!isArr(P.requirements, 3)) errs.push('requirements needs ≥3');
  if (!isArr(P.steps, 4) || !P.steps.every((s) => isStr(s.title) && isStr(s.text))) errs.push('steps needs ≥4 {title, text, code?}');
  ['starter', 'solution'].forEach((k) => {
    const s = P[k];
    if (!s || typeof s.js !== 'string' || typeof s.html !== 'string' || typeof s.css !== 'string') errs.push(k + ' must be {html, css, js} strings');
    else if (s.js.trim()) syntaxOk(s.js, k + '.js', errs);
  });
  if (P.solution && !isStr(P.solution.js)) errs.push('solution.js is empty');
  if (P.consoleOnly && P.solution && isStr(P.solution.js)) {
    const r = await runCode(P.solution.js);
    if (r.errors.length) errs.push('solution.js throws ' + r.errors[0]);
    else if (isStr(P.solution.output) && P.verify !== false && norm(r.lines.join('\n')) !== norm(P.solution.output)) {
      errs.push('solution.output mismatch.\n   expected: ' + JSON.stringify(norm(P.solution.output)) + '\n   actual:   ' + JSON.stringify(norm(r.lines.join('\n'))));
    }
  }
  if (!isArr(P.hints, 3)) errs.push('hints needs ≥3');
  if (!isArr(P.explanation, 3) || !P.explanation.every((e) => isStr(e.title) && isStr(e.text))) errs.push('explanation needs ≥3 {title, text, code?}');
  if (!isArr(P.mistakes, 2) || !P.mistakes.every((m) => isStr(m.title) && isStr(m.wrong) && isStr(m.right) && isStr(m.why))) errs.push('mistakes needs ≥2 {title, wrong, right, why}');
  checkTeacher(P.teacher, 'teacher', errs);
  if (!isArr(P.extensions, 3)) errs.push('extensions needs ≥3');
  if (!P.explorer || !isStr(P.explorer.note)) errs.push('explorer.note missing');
  if (!P.challenger || !isStr(P.challenger.note)) errs.push('challenger.note missing');
  checkQuiz(P.quiz, 'quiz', errs);
  if (!isArr(P.summary, 3)) errs.push('summary needs ≥3 points');
  if (P.flashcards && !P.flashcards.every((f) => isStr(f.front) && isStr(f.back))) errs.push('flashcards must be {front, back}');
}

function checkGuide(G, errs) {
  if (!isStr(G.overview)) errs.push('overview missing');
  if (!isStr(G.whyItMatters)) errs.push('whyItMatters missing');
  if (!isArr(G.goals, 3)) errs.push('goals needs ≥3');
  if (!isArr(G.prerequisites, 1)) errs.push('prerequisites needs ≥1');
  if (!isArr(G.keyVocabulary, 4) || !G.keyVocabulary.every((k) => isStr(k.term) && isStr(k.meaning))) errs.push('keyVocabulary needs ≥4 {term, meaning}');
  if (!isArr(G.misconceptions, 3) || !G.misconceptions.every((m) => isStr(m.myth) && isStr(m.truth))) errs.push('misconceptions needs ≥3 {myth, truth}');
  if (!G.pacing || !isStr(G.pacing.explorer) || !isStr(G.pacing.challenger)) errs.push('pacing {explorer, challenger} missing');
  if (!isArr(G.unplugged, 2) || !G.unplugged.every((u) => isStr(u.title) && isStr(u.text))) errs.push('unplugged needs ≥2 {title, text}');
  if (!isStr(G.assessment)) errs.push('assessment missing');
  if (!isArr(G.homeworkIdeas, 3)) errs.push('homeworkIdeas needs ≥3');
  if (!isStr(G.revisionPlan)) errs.push('revisionPlan missing');
}

/* ---------- load a content file ---------- */
function loadContent(file) {
  const reg = { lessons: [], projects: [], guides: [] };
  const sb = {
    JSA: {
      lesson: (o) => reg.lessons.push(o),
      project: (o) => reg.projects.push(o),
      levelGuide: (n, o) => reg.guides.push({ n, o })
    }
  };
  sb.window = sb;
  vm.createContext(sb);
  vm.runInContext(fs.readFileSync(file, 'utf8'), sb, { filename: path.basename(file) });
  return reg;
}

/* ---------- main ---------- */
(async function main() {
  const flags = process.argv.slice(2).filter((a) => a.startsWith('--'));
  const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
  if (flags.includes('--list-missing')) {
    const miss = ALL.filter((x) => !fs.existsSync(path.join(ROOT, 'content/lessons', x.id + '.js'))).map((x) => x.id);
    const missG = JSA_SYL.SYLLABUS.filter((lv) => !fs.existsSync(path.join(ROOT, 'content/levels', 'level-' + lv.n + '.js'))).map((lv) => 'level-' + lv.n);
    console.log('Missing lesson/project files (' + miss.length + '):', miss.join(' ') || 'none');
    console.log('Missing level guides (' + missG.length + '):', missG.join(' ') || 'none');
    return;
  }
  let targets = [];
  let guides = [];
  if (!args.length) {
    targets = ALL.map((x) => x.id);
    guides = JSA_SYL.SYLLABUS.map((lv) => lv.n);
  } else {
    args.forEach((a) => {
      const m = /^level:(\d+)$/.exec(a);
      if (m) {
        const n = Number(m[1]);
        targets.push(...ALL.filter((x) => x.level === n).map((x) => x.id));
        guides.push(n);
      } else targets.push(a.replace(/\.js$/, ''));
    });
  }
  let bad = 0;
  let warnCount = 0;
  for (const id of targets) {
    const meta = BY_ID[id];
    const file = path.join(ROOT, 'content/lessons', id + '.js');
    const errs = [];
    const warns = [];
    if (!meta) { console.log('✖ ' + id + ': not in syllabus'); bad++; continue; }
    if (!fs.existsSync(file)) { console.log('… ' + id + ': file not written yet'); bad++; continue; }
    let reg;
    try { reg = loadContent(file); } catch (e) { console.log('✖ ' + id + ': file failed to load — ' + errText(e)); bad++; continue; }
    const items = meta.type === 'project' ? reg.projects : reg.lessons;
    const wrong = meta.type === 'project' ? reg.lessons : reg.projects;
    if (items.length !== 1 || wrong.length) {
      console.log('✖ ' + id + ': file must call JSA.' + meta.type + '({...}) exactly once'); bad++; continue;
    }
    const item = items[0];
    if (item.id !== id) errs.push('id is "' + item.id + '" but should be "' + id + '"');
    try {
      if (meta.type === 'project') await checkProject(item, errs, warns);
      else await checkLesson(item, errs, warns);
    } catch (e) { errs.push('validator crashed: ' + errText(e)); }
    if (errs.length) { bad++; console.log('✖ ' + id + '\n   - ' + errs.join('\n   - ')); }
    else console.log('✔ ' + id + (warns.length ? '  (' + warns.length + ' warning' + (warns.length > 1 ? 's' : '') + ')' : ''));
    if (warns.length && !flags.includes('--no-warn')) { warnCount += warns.length; warns.forEach((w) => console.log('   ⚠ ' + w)); }
  }
  for (const n of guides) {
    const file = path.join(ROOT, 'content/levels', 'level-' + n + '.js');
    if (!fs.existsSync(file)) { console.log('… level-' + n + ' guide: not written yet'); bad++; continue; }
    const errs = [];
    try {
      const reg = loadContent(file);
      if (reg.guides.length !== 1 || reg.guides[0].n !== n) errs.push('must call JSA.levelGuide(' + n + ', {...}) exactly once');
      else checkGuide(reg.guides[0].o, errs);
    } catch (e) { errs.push('failed to load — ' + errText(e)); }
    if (errs.length) { bad++; console.log('✖ level-' + n + ' guide\n   - ' + errs.join('\n   - ')); }
    else console.log('✔ level-' + n + ' guide');
  }
  console.log('\n' + (bad ? '✖ ' + bad + ' item(s) need fixing.' : '✔ All ' + (targets.length + guides.length) + ' item(s) valid.') + (warnCount ? ' ' + warnCount + ' warning(s).' : ''));
  process.exitCode = bad ? 1 : 0;
})();
