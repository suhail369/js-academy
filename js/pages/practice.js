/* Practice hub: level tests, mixed tests, quick-fire, challenge arena,
   teacher's custom questions */
(function () {
  'use strict';
  var JSA = window.JSA;
  var U = JSA.util;
  var h = U.h;

  var TEST_TYPES = ['mcq', 'tf', 'fill', 'predict', 'error'];

  function doneIds(sid, levelN) {
    var p = JSA.store.prog(sid);
    return JSA.syllabus.all().filter(function (x) {
      var r = p.lessons[x.id];
      return (!levelN || x.level === levelN) && r && (r.status === 'completed' || (r.maxStage || 0) >= 3);
    }).map(function (x) { return x.id; });
  }
  JSA.doneIds = doneIds;

  /* Build a mixed test: lesson quiz questions + auto-checked practice questions */
  function buildTest(ids, n, types) {
    var pool = JSA.quizPool(ids).map(function (q) { return JSA.Q.fromQuiz(q); });
    var prac = JSA.practicePool(ids, types || TEST_TYPES).filter(function (q) { return !q.dom; });
    var picked = U.shuffle(pool).slice(0, Math.ceil(n * 0.6)).concat(U.shuffle(prac).slice(0, n));
    return U.shuffle(picked).slice(0, n);
  }
  JSA.buildTest = buildTest;

  function startTest(el, opts) {
    var S = JSA.store;
    var sid = S.currentStudentId();
    U.clear(el);
    var items = buildTest(opts.ids, opts.n || 10, opts.types);
    if (items.length < 3) {
      el.appendChild(JSA.ui.empty('📭', 'Not enough questions yet', 'Finish a few more lessons first — tests are built from lessons you have completed.', h('a', { class: 'btn', href: '#/practice' }, 'Back')));
      return;
    }
    el.appendChild(h('div', { class: 'page-head' },
      h('div', { class: 'grow' }, h('div', { class: 'eyebrow' }, opts.eyebrow || 'Practice test'), h('h1', null, opts.title), h('p', null, items.length + ' questions · right first time = 1 point, second try = ½ point. Wrong answers go on your revision list.')),
      h('a', { class: 'btn btn-ghost', href: '#/practice' }, U.iconEl('chevronLeft', 16), 'All tests')));
    var host = h('div');
    el.appendChild(host);
    JSA.Q.runAssessment(host, items, {
      retryLabel: 'Same questions again',
      afterActions: h('button', { class: 'btn btn-primary', onClick: function () { startTest(el, opts); } }, U.iconEl('refresh', 16), 'New random test'),
      onFinish: function (pct, d) {
        if (!sid || S.isTeacher()) return;
        S.recordTest(sid, opts.testId, pct, opts.title);
        // Mark wrong items so they show up in weak topics / "retry wrong answers"
        d.details.forEach(function (x) {
          if (x && x.key && x.score < 1) S.recordAnswer(sid, x.key, { correct: false, lessonId: x.lesson, type: 'test' });
        });
      }
    });
  }
  JSA.startTest = startTest;

  function testCard(icon, title, sub, best, btn) {
    return h('div', { class: 'card hoverable stack-sm' },
      h('div', { class: 'row between' }, h('span', { style: { fontSize: '1.8rem' } }, icon), best ? h('span', { class: 'pill ' + (best.best >= 80 ? 'green' : best.best >= 60 ? 'yellow' : 'red') }, 'Best ' + best.best + '%') : h('span', { class: 'pill' }, 'Not taken')),
      h('h3', { class: 'mb-0' }, title), h('p', { class: 'small muted mb-0 grow' }, sub), btn);
  }

  JSA.pages.practice = {
    render: function (el, params) {
      var S = JSA.store;
      var sid = S.currentStudentId();
      if (!sid) { el.appendChild(JSA.ui.empty('👀', 'Pick a student', 'Choose a student from the profile menu to see their practice.')); return; }
      var p = S.prog(sid);
      var section = params[0];
      JSA.setTitle('Quizzes & tests');

      if (section === 'level') {
        var n = Number(params[1]);
        var lv = JSA.syllabus.level(n);
        startTest(el, { ids: doneIds(sid, n).length ? doneIds(sid, n) : (S.isTeacher() ? lv.lessons.map(function (l) { return l.id; }) : []), n: 10, testId: 'level-' + n, title: 'Level ' + n + ' test: ' + lv.title, eyebrow: lv.emoji + ' Level test' });
        return;
      }
      if (section === 'mixed') {
        startTest(el, { ids: doneIds(sid), n: 12, testId: 'mixed', title: 'Mixed practice test', eyebrow: '🎲 Everything so far' });
        return;
      }
      if (section === 'predict') {
        startTest(el, { ids: doneIds(sid), n: 6, types: ['predict'], testId: 'predict', title: 'Quick-fire: predict the output', eyebrow: '🔮 Read code like a computer' });
        return;
      }
      if (section === 'bugs') {
        startTest(el, { ids: doneIds(sid), n: 6, types: ['error'], testId: 'bugs', title: 'Bug hunt', eyebrow: '🐞 Find the mistake' });
        return;
      }

      el.appendChild(h('div', { class: 'page-head' }, h('div', { class: 'grow' },
        h('div', { class: 'eyebrow' }, 'Practise'), h('h1', null, 'Quizzes, tests & challenges'),
        h('p', null, 'Every test is built from lessons you have finished, with fresh random questions each time. Mistakes aren\'t bad — they show you exactly what to practise next.'))));

      /* --- quick tests --- */
      var done = doneIds(sid);
      var quick = h('div', { class: 'grid grid-3' },
        testCard('🎲', 'Mixed practice test', '12 random questions from everything you have learned so far.', p.tests.mixed, h('a', { class: 'btn btn-primary', href: '#/practice/mixed' }, 'Start test')),
        testCard('🔮', 'Predict the output', '6 quick-fire questions: read the code and work out what it prints.', p.tests.predict, h('a', { class: 'btn', href: '#/practice/predict' }, 'Start')),
        testCard('🐞', 'Bug hunt', '6 pieces of broken code. Can you spot what\'s wrong?', p.tests.bugs, h('a', { class: 'btn', href: '#/practice/bugs' }, 'Start')));
      el.appendChild(h('section', { class: 'section-block' }, h('div', { class: 'section-label' }, h('h3', null, '⚡ Quick tests')),
        done.length ? quick : JSA.ui.empty('📖', 'Tests unlock as you learn', 'Finish your first lesson to unlock practice tests.', h('a', { class: 'btn btn-primary', href: '#/learn' }, 'Go to lessons'))));

      /* --- level tests --- */
      var lvGrid = h('div', { class: 'grid grid-auto' });
      JSA.SYLLABUS.forEach(function (lv) {
        var d = doneIds(sid, lv.n).length;
        var best = p.tests['level-' + lv.n];
        var ok = d > 0;
        lvGrid.appendChild(h('div', { class: 'card stack-sm' + (ok ? ' hoverable' : ''), style: ok ? null : { opacity: 0.6 } },
          h('div', { class: 'row between' }, JSA.ui.levelChip(lv.n), best ? h('span', { class: 'pill ' + (best.best >= 80 ? 'green' : best.best >= 60 ? 'yellow' : 'red') }, best.best + '%') : null),
          h('div', { style: { fontWeight: 800 } }, lv.emoji + ' ' + lv.title),
          h('div', { class: 'tiny faint' }, ok ? 'Questions from ' + U.plural(d, 'lesson') + ' you have done' : 'Finish a lesson in this level first'),
          ok ? h('a', { class: 'btn btn-sm', href: '#/practice/level/' + lv.n }, best ? 'Retake' : 'Take test') : h('span', { class: 'btn btn-sm', 'aria-disabled': 'true', style: { pointerEvents: 'none', opacity: 0.6 } }, U.iconEl('lock', 14), 'Locked')));
      });
      el.appendChild(h('section', { class: 'section-block' }, h('div', { class: 'section-label' }, h('h3', null, '🏁 Level tests')), lvGrid));

      /* --- teacher's questions --- */
      var custom = S.teacher().questions.filter(function (q) { return !q.students || !q.students.length || q.students.indexOf(sid) !== -1; });
      if (custom.length) {
        var cHost = h('div', { class: 'stack' });
        custom.forEach(function (q, i) {
          cHost.appendChild(JSA.Q.render(q, { key: 'custom:' + q.id, sid: S.isTeacher() ? null : sid, teacherView: S.isTeacher(), number: 'T' + (i + 1) }));
        });
        el.appendChild(h('section', { class: 'section-block' }, h('div', { class: 'section-label' }, h('h3', null, '🎓 Questions from your teacher')), cHost));
      }

      /* --- challenge arena --- */
      var chHost = h('div', { class: 'stack-sm' });
      var allLessons = JSA.syllabus.all().filter(function (x) { var it = JSA.getItem(x.id); return it && it.challenge; });
      var avail = allLessons.filter(function (x) { return done.indexOf(x.id) !== -1; });
      var solvedCount = 0;
      avail.forEach(function (x) {
        var it = JSA.getItem(x.id);
        var key = x.id + ':' + (it.challenge.id || 'challenge');
        var a = p.answers[key];
        var solved = a && a.correct === true;
        if (solved) solvedCount++;
        var det = h('details', { class: 'disclosure' }, h('summary', null,
          h('span', { class: 'pill ' + (solved ? 'green' : a ? 'orange' : '') }, solved ? '✓ Solved' : a ? 'Tried' : 'New'),
          h('span', null, JSA.syllabus.number(x.id) + ' ' + x.title)));
        var body = h('div', { class: 'disc-body' });
        det.appendChild(body);
        det.addEventListener('toggle', function () { if (det.open && !body.firstChild) body.appendChild(JSA.Q.render(it.challenge, { key: key, lessonId: x.id, sid: S.isTeacher() ? null : sid, teacherView: S.isTeacher(), isChallenge: true, number: '★' })); });
        chHost.appendChild(det);
      });
      el.appendChild(h('section', { class: 'section-block' },
        h('div', { class: 'section-label' }, h('h3', null, '🏔️ Challenge arena'), h('span', { class: 'pill', style: { marginLeft: 'auto' } }, solvedCount + ' / ' + avail.length + ' solved')),
        avail.length ? chHost : JSA.ui.empty('🏔️', 'No challenges yet', 'Every lesson ends with a challenge question. Finish lessons to collect them here.')));

      /* --- history --- */
      var testsTaken = Object.keys(p.tests);
      if (testsTaken.length) {
        el.appendChild(h('section', { class: 'section-block' }, h('div', { class: 'section-label' }, h('h3', null, '📊 Test history')),
          h('div', { class: 'table-wrap' }, h('table', { class: 'table' },
            h('thead', null, h('tr', null, h('th', null, 'Test'), h('th', null, 'Best'), h('th', null, 'Last'), h('th', null, 'Attempts'), h('th', null, 'When'))),
            h('tbody', null, testsTaken.map(function (k) {
              var t = p.tests[k];
              var name = k.indexOf('level-') === 0 ? 'Level ' + k.slice(6) + ' test' : ({ mixed: 'Mixed practice test', predict: 'Predict the output', bugs: 'Bug hunt', revision: 'Weekly revision quiz', wrong: 'Retry wrong answers' })[k] || k;
              return h('tr', null, h('td', null, name), h('td', null, t.best + '%'), h('td', null, t.last + '%'), h('td', null, t.attempts), h('td', { class: 'faint' }, U.relTime(t.at)));
            }))))));
      }
    }
  };
})();
