/* =====================================================================
   Gamification (XP ranks, badges, streaks) + learning insights
   (stats, weak topics, path suggestions, daily tasks, recommendations)
   ===================================================================== */
(function () {
  'use strict';
  var JSA = (window.JSA = window.JSA || {});
  var U = JSA.util;
  var S = function () { return JSA.store; };

  var RANKS = [
    { xp: 0, name: 'Rookie Coder', emoji: '🐣' },
    { xp: 250, name: 'Apprentice', emoji: '🔧' },
    { xp: 700, name: 'Code Cadet', emoji: '🎒' },
    { xp: 1400, name: 'Script Scout', emoji: '🧭' },
    { xp: 2400, name: 'Bug Buster', emoji: '🐞' },
    { xp: 3600, name: 'Logic Knight', emoji: '🛡️' },
    { xp: 5000, name: 'Function Wizard', emoji: '🧙' },
    { xp: 7000, name: 'DOM Ranger', emoji: '🏹' },
    { xp: 9500, name: 'Code Captain', emoji: '🧑‍✈️' },
    { xp: 12500, name: 'JavaScript Hero', emoji: '🦸' }
  ];
  function rankFor(xp) {
    var r = RANKS[0];
    RANKS.forEach(function (x) { if (xp >= x.xp) r = x; });
    return r;
  }
  function nextRank(xp) { return RANKS.filter(function (x) { return x.xp > xp; })[0] || null; }

  function levelDone(p, n) {
    var lv = JSA.syllabus.level(n);
    return lv && lv.lessons.every(function (l) { return p.lessons[l.id] && p.lessons[l.id].status === 'completed'; });
  }
  function countDone(p, pred) {
    return Object.keys(p.lessons).filter(function (id) { return p.lessons[id].status === 'completed' && (!pred || pred(id)); }).length;
  }
  function projectsDone(p) { return countDone(p, function (id) { var m = JSA.syllabus.get(id); return m && m.type === 'project'; }); }

  var BADGES = [
    { id: 'first-code', emoji: '⌨️', name: 'First Code Written', desc: 'Run your very first piece of code.', test: function (p) { return p.counters.runs >= 1; } },
    { id: 'first-steps', emoji: '👣', name: 'First Steps', desc: 'Complete your first lesson.', test: function (p) { return countDone(p) >= 1; } },
    { id: 'js-explorer', emoji: '🧭', name: 'JavaScript Explorer', desc: 'Complete Level 1: Programming Foundations.', test: function (p) { return levelDone(p, 1); } },
    { id: 'variable-master', emoji: '📦', name: 'Variable Master', desc: 'Complete Level 2: JavaScript Fundamentals.', test: function (p) { return levelDone(p, 2); } },
    { id: 'decision-maker', emoji: '🔀', name: 'Decision Maker', desc: 'Complete Level 3: Making Decisions.', test: function (p) { return levelDone(p, 3); } },
    { id: 'loop-champion', emoji: '🔁', name: 'Loop Champion', desc: 'Complete Level 4: Loops.', test: function (p) { return levelDone(p, 4); } },
    { id: 'function-expert', emoji: '🧩', name: 'Function Expert', desc: 'Complete Level 5: Functions.', test: function (p) { return levelDone(p, 5); } },
    { id: 'array-ace', emoji: '📚', name: 'Array Ace', desc: 'Complete Level 6: Arrays.', test: function (p) { return levelDone(p, 6); } },
    { id: 'object-architect', emoji: '🗂️', name: 'Object Architect', desc: 'Complete Level 7: Objects.', test: function (p) { return levelDone(p, 7); } },
    { id: 'dom-developer', emoji: '🖱️', name: 'DOM Developer', desc: 'Complete Level 8: DOM Manipulation.', test: function (p) { return levelDone(p, 8); } },
    { id: 'modern-js', emoji: '🚀', name: 'Modern JS Wizard', desc: 'Complete Level 9: Advanced Foundations.', test: function (p) { return levelDone(p, 9); } },
    { id: 'project-builder', emoji: '🏗️', name: 'Project Builder', desc: 'Finish your first project.', test: function (p) { return projectsDone(p) >= 1; } },
    { id: 'master-builder', emoji: '🏆', name: 'Master Builder', desc: 'Finish 8 projects.', test: function (p) { return projectsDone(p) >= 8; } },
    { id: 'graduate', emoji: '🎓', name: 'JavaScript Graduate', desc: 'Complete every lesson and project in the course.', test: function (p) { return countDone(p) >= JSA.syllabus.all().length; } },
    { id: 'perfect-score', emoji: '💯', name: 'Perfect Score', desc: 'Get 100% on a lesson quiz.', test: function (p) { return p.counters.perfectQuizzes >= 1; } },
    { id: 'quiz-whiz', emoji: '🧠', name: 'Quiz Whiz', desc: 'Score 80% or more on 10 quizzes.', test: function (p) { return p.counters.goodQuizzes >= 10; } },
    { id: 'bug-hunter', emoji: '🐞', name: 'Bug Hunter', desc: 'Correctly spot 10 bugs in find-the-error questions.', test: function (p) { return p.counters.bugFixes >= 10; } },
    { id: 'challenge-crusher', emoji: '💪', name: 'Challenge Crusher', desc: 'Solve 5 challenge questions.', test: function (p) { return p.counters.challenges >= 5; } },
    { id: 'independent', emoji: '🦉', name: 'Independent Thinker', desc: 'Solve 10 coding questions without any hints.', test: function (p) { return p.counters.noHintCode >= 10; } },
    { id: 'comeback', emoji: '🔥', name: 'Comeback Kid', desc: 'Retake a quiz you found hard and score 80%+.', test: function (p) { return p.counters.comeback >= 1; } },
    { id: 'streak-3', emoji: '✨', name: 'On a Roll', desc: 'Keep a 3-day learning streak.', test: function (p) { return streakInfo(p).best >= 3; } },
    { id: 'streak-7', emoji: '📅', name: 'Week Warrior', desc: 'Keep a 7-day learning streak.', test: function (p) { return streakInfo(p).best >= 7; } },
    { id: 'streak-30', emoji: '🌟', name: 'Unstoppable', desc: 'Keep a 30-day learning streak.', test: function (p) { return streakInfo(p).best >= 30; } },
    { id: 'memory-master', emoji: '🃏', name: 'Memory Master', desc: 'Review 100 flashcards.', test: function (p) { return p.counters.flashReviews >= 100; } },
    { id: 'homework-hero', emoji: '📝', name: 'Homework Hero', desc: 'Submit 5 homework assignments.', test: function (p) { return p.counters.homeworkSubmitted >= 5; } },
    { id: 'tinkerer', emoji: '🔬', name: 'Tinkerer', desc: 'Run code 100 times.', test: function (p) { return p.counters.runs >= 100; } }
  ];

  /* ---------- streaks (one missed day per week is forgiven) ---------- */
  function activeDay(p, key) {
    var a = p.activity[key];
    return !!(a && (a.xp > 0 || a.lessons > 0 || a.quizzes > 0 || a.flash > 0 || a.practice > 0 || a.runs > 0));
  }
  function streakInfo(p) {
    var days = Object.keys(p.activity).filter(function (k) { return activeDay(p, k); }).sort();
    if (!days.length) return { current: 0, best: 0, activeToday: false };
    // best streak: walk through all days
    function walk(fromKey, stopKey) {
      var count = 0;
      var usedFreeze = {};
      var d = U.parseDay(fromKey);
      for (var i = 0; i < 800; i++) {
        var k = U.dayKey(d);
        if (stopKey && k < stopKey) break;
        if (activeDay(p, k)) count++;
        else {
          var wk = U.dayKey(U.weekStart(d));
          if (usedFreeze[wk] || !activeDay(p, U.dayKey(U.addDays(d, -1)))) break;
          usedFreeze[wk] = true;
        }
        d = U.addDays(d, -1);
      }
      return count;
    }
    var todayKey = U.dayKey();
    var activeToday = activeDay(p, todayKey);
    var startKey = activeToday ? todayKey : U.dayKey(U.addDays(new Date(), -1));
    var current = activeDay(p, startKey) ? walk(startKey, days[0]) : 0;
    var best = current;
    // compute best by checking each active day as an end point (cheap enough for a 6-month course)
    days.forEach(function (k) { var c = walk(k, days[0]); if (c > best) best = c; });
    return { current: current, best: best, activeToday: activeToday };
  }

  /* ---------- badges ---------- */
  function checkBadges(sid) {
    var p = S().prog(sid);
    if (!p) return [];
    var newly = [];
    BADGES.forEach(function (b) {
      if (p.badges[b.id]) return;
      var ok = false;
      try { ok = b.test(p); } catch (e) { ok = false; }
      if (ok) {
        p.badges[b.id] = Date.now();
        newly.push(b);
        S().logEvent(sid, { type: 'badge', id: b.id });
      }
    });
    if (newly.length) {
      newly.forEach(function (b) { S().addXP(sid, 50, 'Badge: ' + b.name); });
      S().commit(sid);
      newly.forEach(function (b) { S().emit('badge', { sid: sid, badge: b }); });
    }
    return newly;
  }
  function badge(id) { return BADGES.filter(function (b) { return b.id === id; })[0] || null; }

  /* ---------- stats ---------- */
  function stats(sid) {
    var p = S().prog(sid);
    var all = JSA.syllabus.all();
    var done = all.filter(function (x) { return p.lessons[x.id] && p.lessons[x.id].status === 'completed'; });
    var quizScores = Object.keys(p.lessons).map(function (id) { return p.lessons[id].quiz; }).filter(function (q) { return q && q.attempts; });
    var avgQuiz = quizScores.length ? Math.round(quizScores.reduce(function (s, q) { return s + q.best; }, 0) / quizScores.length) : null;
    var answers = Object.keys(p.answers).map(function (k) { return p.answers[k]; });
    var firstTries = answers.filter(function (a) { return a.firstTry !== null && a.firstTry !== undefined; });
    var accuracy = firstTries.length ? Math.round(firstTries.filter(function (a) { return a.firstTry; }).length / firstTries.length * 100) : null;
    var next = nextLesson(sid);
    var nextMeta = next ? JSA.syllabus.get(next) : null;
    var perLevel = JSA.SYLLABUS.map(function (lv) {
      var d = lv.lessons.filter(function (l) { return p.lessons[l.id] && p.lessons[l.id].status === 'completed'; }).length;
      return { n: lv.n, done: d, total: lv.lessons.length, pct: U.pct(d, lv.lessons.length) };
    });
    var lastActive = 0;
    Object.keys(p.lessons).forEach(function (id) { var r = p.lessons[id]; lastActive = Math.max(lastActive, r.lastVisit || 0, r.completedAt || 0); });
    if (p.events[0]) lastActive = Math.max(lastActive, p.events[0].at);
    return {
      total: all.length,
      completed: done.length,
      pct: U.pct(done.length, all.length),
      lessonsDone: done.filter(function (x) { return x.type === 'lesson'; }).length,
      projectsDone: done.filter(function (x) { return x.type === 'project'; }).length,
      avgQuiz: avgQuiz,
      quizzesTaken: quizScores.length,
      accuracy: accuracy,
      xp: p.xp,
      rank: rankFor(p.xp),
      nextRank: nextRank(p.xp),
      streak: streakInfo(p),
      nextId: next,
      currentLevel: nextMeta ? nextMeta.level : 10,
      perLevel: perLevel,
      badges: Object.keys(p.badges).length,
      lastActive: lastActive
    };
  }

  function nextLesson(sid) {
    var p = S().prog(sid);
    var order = JSA.syllabus.order();
    // most recently visited unfinished lesson first
    var started = order.filter(function (id) { return p.lessons[id] && p.lessons[id].status !== 'completed'; });
    if (started.length) {
      started.sort(function (a, b) { return (p.lessons[b].lastVisit || 0) - (p.lessons[a].lastVisit || 0); });
      return started[0];
    }
    for (var i = 0; i < order.length; i++) if (!p.lessons[order[i]] || p.lessons[order[i]].status !== 'completed') return order[i];
    return null;
  }

  /* ---------- weak topics ---------- */
  function weakTopics(sid) {
    var p = S().prog(sid);
    var map = {};
    function get(id) { return map[id] || (map[id] = { id: id, weight: 0, reasons: [], wrongKeys: [] }); }
    Object.keys(p.lessons).forEach(function (id) {
      var r = p.lessons[id];
      if (r.quiz && r.quiz.attempts && r.quiz.best < 70) {
        var w = get(id); w.weight += (70 - r.quiz.best) / 10 + 1; w.reasons.push('Quiz best ' + r.quiz.best + '%');
      }
      if (r.status !== 'completed' && r.stage >= 1) { var u = get(id); u.weight += 0.5; u.unfinished = true; }
    });
    Object.keys(p.answers).forEach(function (key) {
      var a = p.answers[key];
      var id = a.lessonId || key.split(':')[0];
      if (!JSA.syllabus.get(id)) return;
      if (a.correct === false) { var w = get(id); w.weight += 1.5; w.wrongKeys.push(key); }
      else if (a.revealed) { var w2 = get(id); w2.weight += 1; }
      else if (a.wrongCount >= 3) { var w3 = get(id); w3.weight += 0.6; }
    });
    Object.keys(map).forEach(function (id) {
      var w = map[id];
      if (w.wrongKeys.length) w.reasons.push(U.plural(w.wrongKeys.length, 'question') + ' still wrong');
      if (w.unfinished) w.reasons.push('Not finished');
    });
    return Object.keys(map).map(function (id) { return map[id]; })
      .filter(function (w) { return w.weight >= 1; })
      .sort(function (a, b) { return b.weight - a.weight; });
  }

  /* ---------- path suggestion (based on performance, not age) ---------- */
  function pathSuggestion(sid) {
    var st = S().student(sid);
    var p = S().prog(sid);
    var recent = Object.keys(p.lessons).filter(function (id) { var r = p.lessons[id]; return r.status === 'completed' && r.quiz && r.quiz.attempts; })
      .sort(function (a, b) { return (p.lessons[b].completedAt || 0) - (p.lessons[a].completedAt || 0); }).slice(0, 5);
    if (recent.length < 3) return null;
    var avg = Math.round(recent.reduce(function (s, id) { return s + p.lessons[id].quiz.best; }, 0) / recent.length);
    var ans = Object.keys(p.answers).map(function (k) { return p.answers[k]; }).filter(function (a) { return recent.indexOf(a.lessonId) !== -1 && a.firstTry !== null && a.firstTry !== undefined; });
    var acc = ans.length ? Math.round(ans.filter(function (a) { return a.firstTry; }).length / ans.length * 100) : avg;
    if (st.path === 'explorer' && avg >= 85 && acc >= 75) {
      return { to: 'challenger', reason: 'Last ' + recent.length + ' lessons: quiz average ' + avg + '% and ' + acc + '% of questions right first time. Ready for harder problems!' };
    }
    if (st.path === 'challenger' && (avg < 60 || acc < 45)) {
      return { to: 'explorer', reason: 'Last ' + recent.length + ' lessons: quiz average ' + avg + '% and ' + acc + '% right first time. A steadier pace with more practice may help.' };
    }
    return null;
  }

  /* ---------- flashcards due ---------- */
  function dueCards(sid) {
    var p = S().prog(sid);
    var done = Object.keys(p.lessons).filter(function (id) { return p.lessons[id].status === 'completed' || (p.lessons[id].maxStage || 0) >= 4; });
    var cards = JSA.allFlashcards(done);
    var t = U.dayKey();
    return cards.filter(function (c) { var r = p.flashcards[c.key]; return !r || r.due <= t; })
      .sort(function (a, b) {
        var ra = p.flashcards[a.key], rb = p.flashcards[b.key];
        return (ra ? ra.box : 0) - (rb ? rb.box : 0);
      });
  }

  /* ---------- assignments for a student ---------- */
  function assignmentsFor(sid) {
    var t = S().teacher();
    var p = S().prog(sid);
    return t.assignments.filter(function (a) { return a.students.indexOf(sid) !== -1; }).map(function (a) {
      var done = false;
      if (a.type === 'lesson') done = !!(p.lessons[a.lessonId] && p.lessons[a.lessonId].status === 'completed');
      else { var hw = p.homework[a.id]; done = !!(hw && (hw.status === 'submitted' || hw.status === 'reviewed')); }
      return Object.assign({ done: done }, a);
    }).sort(function (a, b) { return (a.due || '9999') < (b.due || '9999') ? -1 : 1; });
  }

  /* ---------- daily tasks ---------- */
  function dailyTasks(sid) {
    var st = S().student(sid);
    var p = S().prog(sid);
    var a = p.activity[U.dayKey()] || {};
    var tasks = [];
    var next = nextLesson(sid);
    if (next) {
      var m = JSA.syllabus.get(next);
      var lessonTouched = Object.keys(p.lessons).some(function (id) { var r = p.lessons[id]; return (r.lastVisit && U.dayKey(r.lastVisit) === U.dayKey()) || (r.completedAt && U.dayKey(r.completedAt) === U.dayKey()); });
      tasks.push({ id: 'lesson', title: (p.lessons[next] ? 'Continue ' : 'Start ') + (m.type === 'project' ? 'project' : 'lesson') + ' ' + JSA.syllabus.number(next), sub: m.title, href: '#/lesson/' + next, done: lessonTouched && (a.practice > 0 || a.quizzes > 0 || a.lessons > 0) });
    }
    var target = st.path === 'explorer' ? 8 : 5;
    var due = dueCards(sid).length;
    if (due || a.flash) {
      tasks.push({ id: 'flash', title: 'Review ' + target + ' flashcards', sub: due + ' due · ' + (a.flash || 0) + ' reviewed today', href: '#/revision/flashcards', done: (a.flash || 0) >= Math.min(target, due + (a.flash || 0)) && (a.flash || 0) > 0 });
    }
    var weak = weakTopics(sid).filter(function (w) { return w.wrongKeys.length; });
    if (weak.length || a.retries) {
      tasks.push({ id: 'retry', title: 'Fix 2 mistakes', sub: 'Retry questions you got wrong', href: '#/revision', done: (a.retries || 0) >= 2 });
    }
    var hw = assignmentsFor(sid).filter(function (x) { return !x.done; });
    if (hw.length) tasks.push({ id: 'hw', title: 'Teacher task: ' + hw[0].title, sub: hw[0].due ? 'Due ' + U.fmtDate(hw[0].due) : 'Assigned by your teacher', href: hw[0].type === 'lesson' ? '#/lesson/' + hw[0].lessonId : '#/homework/' + hw[0].id, done: false });
    if (st.path === 'challenger') tasks.push({ id: 'challenge', title: 'Solve a challenge question', sub: 'Any lesson’s challenge counts', href: '#/practice', done: (a.challenges || 0) >= 1 });
    else tasks.push({ id: 'practice', title: 'Answer 3 practice questions', sub: 'From any lesson you have started', href: next ? '#/lesson/' + next + '/practice' : '#/practice', done: (a.practice || 0) >= 3 });
    return tasks;
  }

  JSA.game = {
    RANKS: RANKS, BADGES: BADGES, rankFor: rankFor, nextRank: nextRank, badge: badge, checkBadges: checkBadges,
    streakInfo: streakInfo, stats: stats, nextLesson: nextLesson, weakTopics: weakTopics, pathSuggestion: pathSuggestion,
    dueCards: dueCards, assignmentsFor: assignmentsFor, dailyTasks: dailyTasks
  };
})();
