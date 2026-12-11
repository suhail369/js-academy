/* =====================================================================
   Store — all persistent state (localStorage), events and progress API
   ===================================================================== */
(function () {
  'use strict';
  var JSA = (window.JSA = window.JSA || {});
  var U = JSA.util;
  var KEY = 'jsacademy.v1';
  var listeners = {};
  var state = null;
  var storageOk = true;

  function newProgress() {
    return {
      xp: 0,
      lessons: {},      // id -> { status, stage, startedAt, completedAt, visits, quiz:{best,last,attempts,history,wrong} }
      answers: {},      // key -> { correct, attempts, wrongCount, hintsUsed, revealed, answer, at, type, lessonId, track, firstTry }
      badges: {},       // id -> timestamp
      activity: {},     // 'YYYY-MM-DD' -> { xp, lessons, quizzes, flash, practice, retries, challenges, runs }
      flashcards: {},   // key -> { box, due, seen }
      tests: {},        // testId -> { best, last, attempts, at }
      projects: {},     // id -> { status:'started'|'done', code:{html,css,js}, reqs:{}, hintsShown, at, doneAt }
      homework: {},     // assignmentId -> { status:'submitted'|'reviewed', submittedAt, answers:{} }
      snippets: [],     // saved playground code
      counters: { runs: 0, flashReviews: 0, bugFixes: 0, challenges: 0, noHintCode: 0, homeworkSubmitted: 0, perfectQuizzes: 0, goodQuizzes: 0, comeback: 0 },
      events: [],       // recent activity feed
      unlocked: {},     // lessons unlocked by the teacher
      updatedAt: 0
    };
  }

  function defaults() {
    return {
      version: 1,
      firstRun: true,
      active: null,
      settings: { theme: 'system', pinHash: null, courseStart: U.dayKey(), lockLessons: true, syncUrl: '', syncEnabled: false },
      students: {
        s1: { id: 's1', name: 'Student 1', age: 13, avatar: '🦊', path: 'challenger' },
        s2: { id: 's2', name: 'Student 2', age: 11, avatar: '🐼', path: 'explorer' }
      },
      progress: { s1: newProgress(), s2: newProgress() },
      teacher: { assignments: [], questions: [], reviews: {}, notes: {}, weeksDone: {}, updatedAt: 0 },
      updatedAt: 0
    };
  }

  function migrate(s) {
    var d = defaults();
    s = s && typeof s === 'object' ? s : d;
    s.settings = Object.assign({}, d.settings, s.settings || {});
    s.students = s.students || d.students;
    s.teacher = Object.assign({}, d.teacher, s.teacher || {});
    s.progress = s.progress || {};
    Object.keys(s.students).forEach(function (id) {
      var p = s.progress[id] || newProgress();
      var np = newProgress();
      Object.keys(np).forEach(function (k) { if (p[k] === undefined) p[k] = np[k]; });
      p.counters = Object.assign({}, np.counters, p.counters || {});
      s.progress[id] = p;
    });
    s.version = 1;
    return s;
  }

  function load() {
    var raw = null;
    try { raw = window.localStorage.getItem(KEY); } catch (e) { storageOk = false; }
    if (raw) {
      try { state = migrate(JSON.parse(raw)); } catch (e) {
        console.error('Saved data was unreadable — starting fresh (a backup copy was kept).', e);
        try { window.localStorage.setItem(KEY + '.corrupt-' + Date.now(), raw); } catch (e2) { /* ignore */ }
        state = defaults();
      }
    } else state = defaults();
    return state;
  }

  var saveTimer = null;
  function saveNow() {
    if (!state) return;
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
      storageOk = true;
    } catch (e) {
      storageOk = false;
      emit('storage-error', e);
    }
    if (JSA.sync && JSA.sync.enabled()) JSA.sync.schedulePush();
    if (JSA.cloud && JSA.cloud.active()) JSA.cloud.schedulePush();
  }
  function save() { clearTimeout(saveTimer); saveTimer = setTimeout(saveNow, 250); }
  window.addEventListener('beforeunload', function () { if (saveTimer) { clearTimeout(saveTimer); saveNow(); } });

  function on(evt, fn) { (listeners[evt] = listeners[evt] || []).push(fn); return function () { off(evt, fn); }; }
  function off(evt, fn) { listeners[evt] = (listeners[evt] || []).filter(function (f) { return f !== fn; }); }
  function emit(evt, data) { (listeners[evt] || []).slice().forEach(function (f) { try { f(data); } catch (e) { console.error(e); } }); }

  function touch(sid) {
    var now = Date.now();
    state.updatedAt = now;
    if (sid && state.progress[sid]) state.progress[sid].updatedAt = now;
  }
  function commit(sid) { touch(sid); save(); emit('change', { sid: sid }); }

  /* ---------- accessors ---------- */
  function activeId() { return state.active; }
  function isTeacher() { return state.active === 'teacher'; }
  function studentIds() { return Object.keys(state.students); }
  function student(id) { return state.students[id || state.active] || null; }
  function prog(id) { return state.progress[id || state.active] || null; }
  /* The student whose data the current view uses (teacher can "view as") */
  var viewAs = null;
  function currentStudentId() {
    if (state.active && state.active !== 'teacher') return state.active;
    return viewAs || null;
  }

  /* ---------- activity / xp ---------- */
  function today(sid) {
    var p = prog(sid);
    var k = U.dayKey();
    var a = p.activity[k];
    if (!a) a = p.activity[k] = { xp: 0, lessons: 0, quizzes: 0, flash: 0, practice: 0, retries: 0, challenges: 0, runs: 0 };
    return a;
  }
  function bump(sid, field, n) {
    if (!sid || !state.progress[sid]) return;
    today(sid)[field] = (today(sid)[field] || 0) + (n || 1);
  }
  function addXP(sid, amount, reason) {
    if (!sid || !state.progress[sid] || !amount) return;
    var p = prog(sid);
    var before = JSA.game ? JSA.game.rankFor(p.xp) : null;
    p.xp += amount;
    today(sid).xp += amount;
    emit('xp', { sid: sid, amount: amount, reason: reason });
    if (JSA.game) {
      var after = JSA.game.rankFor(p.xp);
      if (before && after.name !== before.name) emit('rank', { sid: sid, rank: after });
    }
  }
  function logEvent(sid, ev) {
    var p = prog(sid);
    if (!p) return;
    ev.at = Date.now();
    p.events.unshift(ev);
    if (p.events.length > 150) p.events.length = 150;
  }

  /* ---------- lessons ---------- */
  function lessonRec(sid, id, create) {
    var p = prog(sid);
    if (!p) return null;
    if (!p.lessons[id] && create) p.lessons[id] = { status: 'started', stage: 0, startedAt: Date.now(), visits: 0 };
    return p.lessons[id] || null;
  }
  function visitLesson(sid, id) {
    if (!sid) return;
    var isNew = !prog(sid).lessons[id];
    var r = lessonRec(sid, id, true);
    r.visits = (r.visits || 0) + 1;
    r.lastVisit = Date.now();
    if (isNew) logEvent(sid, { type: 'start', id: id });
    bump(sid, 'lessons', 0);
    commit(sid);
  }
  function setStage(sid, id, stage) {
    if (!sid) return;
    var r = lessonRec(sid, id, true);
    if (stage > (r.maxStage || 0)) r.maxStage = stage;
    r.stage = stage;
    bump(sid, 'lessons', 0);
    commit(sid);
  }
  function completeLesson(sid, id) {
    if (!sid) return false;
    var r = lessonRec(sid, id, true);
    if (r.status === 'completed') return false;
    r.status = 'completed';
    r.completedAt = Date.now();
    var meta = JSA.syllabus.get(id);
    var isProject = meta && meta.type === 'project';
    addXP(sid, isProject ? 120 : 40, isProject ? 'Project complete' : 'Lesson complete');
    bump(sid, 'lessons');
    logEvent(sid, { type: isProject ? 'project' : 'complete', id: id });
    if (isProject) {
      var pr = prog(sid).projects[id] = prog(sid).projects[id] || {};
      pr.status = 'done';
      pr.doneAt = Date.now();
    }
    commit(sid);
    emit('lesson-complete', { sid: sid, id: id });
    return true;
  }
  function lessonStatus(sid, id) {
    var p = prog(sid);
    if (!p) return 'none';
    var r = p.lessons[id];
    if (!r) return 'none';
    if (r.status === 'completed') {
      if (r.quiz && r.quiz.best < 60) return 'review';
      return 'done';
    }
    return 'started';
  }
  function isUnlocked(sid, id) {
    if (!sid) return true;
    if (!state.settings.lockLessons) return true;
    var p = prog(sid);
    if (p.unlocked[id]) return true;
    if (p.lessons[id]) return true;
    // assigned lessons are unlocked
    var assigned = state.teacher.assignments.some(function (a) { return a.type === 'lesson' && a.lessonId === id && a.students.indexOf(sid) !== -1; });
    if (assigned) return true;
    var prev = JSA.syllabus.prev(id);
    if (!prev) return true;
    var pr = p.lessons[prev];
    return !!(pr && pr.status === 'completed');
  }
  function unlockUpTo(sid, id) {
    var order = JSA.syllabus.order();
    var idx = order.indexOf(id);
    var p = prog(sid);
    for (var i = 0; i <= idx; i++) p.unlocked[order[i]] = true;
    commit(sid);
  }

  /* ---------- quizzes ---------- */
  function recordQuiz(sid, id, score, wrong) {
    if (!sid) return;
    var r = lessonRec(sid, id, true);
    var q = r.quiz || (r.quiz = { best: 0, last: 0, attempts: 0, history: [] });
    var prevBest = q.attempts ? q.best : 0;
    var firstTime = !q.attempts;
    q.attempts++;
    q.last = score;
    q.wrong = wrong || [];
    q.history.push({ score: score, at: Date.now() });
    if (q.history.length > 20) q.history.shift();
    if (score > q.best || firstTime) q.best = Math.max(q.best, score);
    // XP: first attempt earns score/2, later attempts earn the improvement
    var gain = firstTime ? Math.round(score / 2) : Math.max(0, Math.round((score - prevBest) / 2));
    if (gain) addXP(sid, gain, firstTime ? 'Quiz completed' : 'Quiz improved');
    var c = prog(sid).counters;
    if (score === 100) c.perfectQuizzes++;
    if (score >= 80) c.goodQuizzes++;
    if (!firstTime && prevBest < 60 && score >= 80) c.comeback++;
    bump(sid, 'quizzes');
    logEvent(sid, { type: 'quiz', id: id, score: score });
    commit(sid);
  }
  function recordTest(sid, testId, score, label) {
    if (!sid) return;
    var t = prog(sid).tests[testId] || (prog(sid).tests[testId] = { best: 0, last: 0, attempts: 0 });
    var first = !t.attempts;
    var prevBest = t.best;
    t.attempts++;
    t.last = score;
    t.best = Math.max(t.best, score);
    t.at = Date.now();
    var gain = first ? Math.round(score / 2) : Math.max(0, Math.round((score - prevBest) / 2));
    if (gain) addXP(sid, gain, label || 'Practice test');
    bump(sid, 'quizzes');
    logEvent(sid, { type: 'test', id: testId, score: score, label: label });
    commit(sid);
  }

  /* ---------- answers (practice, challenge, homework, custom) ---------- */
  var XP_BY = { core: 8, explorer: 8, challenger: 12, challenge: 25, homework: 10 };
  function recordAnswer(sid, key, info) {
    if (!sid) return null;
    var p = prog(sid);
    var a = p.answers[key] || (p.answers[key] = { attempts: 0, wrongCount: 0, hintsUsed: 0, revealed: false, firstTry: null });
    var wasCorrect = a.correct === true;
    var isRetry = a.correct === false;
    a.attempts++;
    a.at = Date.now();
    if (info.answer !== undefined) a.answer = info.answer;
    if (info.type) a.type = info.type;
    if (info.lessonId) a.lessonId = info.lessonId;
    if (info.track) a.track = info.track;
    if (info.hintsUsed !== undefined) a.hintsUsed = Math.max(a.hintsUsed, info.hintsUsed);
    if (info.correct === null) { a.correct = null; a.pending = true; }
    else if (info.correct) {
      if (a.firstTry === null) a.firstTry = a.attempts === 1;
      a.correct = true;
      a.pending = false;
      if (!wasCorrect && !a.revealed) {
        var kind = info.isChallenge ? 'challenge' : (info.isHomework ? 'homework' : (info.track || 'core'));
        var xp = XP_BY[kind] || 8;
        if (a.hintsUsed === 0 && a.attempts === 1) xp += 2;
        addXP(sid, xp, info.isChallenge ? 'Challenge solved' : 'Correct answer');
        bump(sid, 'practice');
        if (isRetry) bump(sid, 'retries');
        if (info.type === 'error') p.counters.bugFixes++;
        if (info.isChallenge) { p.counters.challenges++; bump(sid, 'challenges'); }
        if (info.type === 'code' && a.hintsUsed === 0) p.counters.noHintCode++;
      }
    } else {
      if (a.firstTry === null) a.firstTry = false;
      a.wrongCount++;
      if (!wasCorrect) a.correct = false;
    }
    commit(sid);
    return a;
  }
  function markRevealed(sid, key) {
    if (!sid) return;
    var a = prog(sid).answers[key] || (prog(sid).answers[key] = { attempts: 0, wrongCount: 0, hintsUsed: 0, firstTry: false });
    a.revealed = true;
    if (a.correct !== true) a.correct = false;
    commit(sid);
  }
  function noteHint(sid, key, n) {
    if (!sid) return;
    var a = prog(sid).answers[key] || (prog(sid).answers[key] = { attempts: 0, wrongCount: 0, hintsUsed: 0, revealed: false, firstTry: null });
    a.hintsUsed = Math.max(a.hintsUsed || 0, n);
    commit(sid);
  }
  function selfMark(sid, key, ok, info) {
    return recordAnswer(sid, key, Object.assign({}, info || {}, { correct: !!ok }));
  }

  /* ---------- flashcards (Leitner boxes 1–5) ---------- */
  var INTERVALS = [0, 1, 2, 4, 8, 16];
  function reviewCard(sid, key, knewIt) {
    if (!sid) return;
    var p = prog(sid);
    var c = p.flashcards[key] || (p.flashcards[key] = { box: 1, due: U.dayKey(), seen: 0 });
    c.seen++;
    c.box = knewIt ? Math.min(5, c.box + 1) : 1;
    c.due = U.dayKey(U.addDays(new Date(), INTERVALS[c.box]));
    p.counters.flashReviews++;
    bump(sid, 'flash');
    addXP(sid, 1, 'Flashcard');
    commit(sid);
  }

  /* ---------- playground / projects / snippets ---------- */
  function countRun(sid) {
    if (!sid) return;
    var p = prog(sid);
    p.counters.runs++;
    bump(sid, 'runs');
    if (p.counters.runs === 1) logEvent(sid, { type: 'first-run' });
    commit(sid);
  }
  function saveProjectCode(sid, id, code) {
    if (!sid) return;
    var p = prog(sid);
    var pr = p.projects[id] || (p.projects[id] = { status: 'started', at: Date.now() });
    pr.code = code;
    pr.savedAt = Date.now();
    if (!pr.status) pr.status = 'started';
    commit(sid);
  }
  function projectRec(sid, id) { var p = prog(sid); return p ? (p.projects[id] || null) : null; }
  function setProjectField(sid, id, field, value) {
    if (!sid) return;
    var p = prog(sid);
    var pr = p.projects[id] || (p.projects[id] = { status: 'started', at: Date.now() });
    pr[field] = value;
    commit(sid);
  }
  function saveSnippet(sid, snip) {
    if (!sid) return null;
    var p = prog(sid);
    var existing = p.snippets.filter(function (s) { return s.id === snip.id; })[0];
    if (existing) Object.assign(existing, snip, { at: Date.now() });
    else { snip.id = snip.id || U.uid('snip'); snip.at = Date.now(); p.snippets.unshift(snip); }
    commit(sid);
    return snip.id;
  }
  function deleteSnippet(sid, id) {
    var p = prog(sid);
    p.snippets = p.snippets.filter(function (s) { return s.id !== id; });
    commit(sid);
  }

  /* ---------- homework ---------- */
  function submitHomework(sid, aid, answers) {
    var p = prog(sid);
    var hw = p.homework[aid] || (p.homework[aid] = {});
    var first = hw.status !== 'submitted' && hw.status !== 'reviewed';
    hw.status = 'submitted';
    hw.submittedAt = Date.now();
    hw.answers = answers || hw.answers || {};
    if (first) {
      p.counters.homeworkSubmitted++;
      addXP(sid, 30, 'Homework submitted');
      logEvent(sid, { type: 'homework', id: aid });
    }
    commit(sid);
  }

  /* ---------- teacher ---------- */
  function teacher() { return state.teacher; }
  function teacherCommit() { state.teacher.updatedAt = Date.now(); commit(null); }

  /* ---------- settings / profiles ---------- */
  function setActive(id) { state.active = id; viewAs = null; commit(null); emit('profile', id); }
  function setViewAs(id) { viewAs = id; emit('change', {}); }
  function updateStudent(id, fields) { Object.assign(state.students[id], fields); touch(id); save(); emit('change', { sid: id }); }
  function settings() { return state.settings; }
  function setSetting(k, v) { state.settings[k] = v; commit(null); }
  function resetStudent(id) { state.progress[id] = newProgress(); commit(id); }
  function resetAll() { state = defaults(); saveNow(); emit('change', {}); }
  function exportData() { return JSON.stringify(state, null, 2); }
  function importData(json) {
    var obj = JSON.parse(json);
    if (!obj || typeof obj !== 'object' || !obj.students || !obj.progress) throw new Error('This file is not a JS Academy backup.');
    state = migrate(obj);
    saveNow();
    emit('change', {});
  }
  function replaceState(obj) { state = migrate(obj); try { window.localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ } emit('change', { remote: true }); }

  JSA.store = {
    load: load, save: save, saveNow: saveNow, on: on, off: off, emit: emit, commit: commit,
    get state() { return state; },
    get storageOk() { return storageOk; },
    activeId: activeId, isTeacher: isTeacher, studentIds: studentIds, student: student, prog: prog,
    currentStudentId: currentStudentId, setViewAs: setViewAs,
    addXP: addXP, bump: bump, today: today, logEvent: logEvent,
    lessonRec: lessonRec, visitLesson: visitLesson, setStage: setStage, completeLesson: completeLesson,
    lessonStatus: lessonStatus, isUnlocked: isUnlocked, unlockUpTo: unlockUpTo,
    recordQuiz: recordQuiz, recordTest: recordTest, recordAnswer: recordAnswer, markRevealed: markRevealed, noteHint: noteHint, selfMark: selfMark,
    reviewCard: reviewCard, countRun: countRun, saveProjectCode: saveProjectCode, projectRec: projectRec, setProjectField: setProjectField,
    saveSnippet: saveSnippet, deleteSnippet: deleteSnippet, submitHomework: submitHomework,
    teacher: teacher, teacherCommit: teacherCommit,
    setActive: setActive, updateStudent: updateStudent, settings: settings, setSetting: setSetting,
    resetStudent: resetStudent, resetAll: resetAll, exportData: exportData, importData: importData, replaceState: replaceState,
    newProgress: newProgress
  };
})();
