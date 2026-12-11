/* Lesson & project page — the 15-part lesson structure split into stages */
(function () {
  'use strict';
  var JSA = window.JSA;
  var U = JSA.util;
  var h = U.h;
  var md = U.md;

  var LESSON_STAGES = [
    { key: 'learn', label: 'Learn', sub: 'Ideas & pictures' },
    { key: 'code', label: 'Code', sub: 'See it work' },
    { key: 'practice', label: 'Practise', sub: 'Try it yourself' },
    { key: 'quiz', label: 'Quiz', sub: '5 questions' },
    { key: 'summary', label: 'Wrap up', sub: 'Summary & finish' }
  ];
  var PROJECT_STAGES = [
    { key: 'brief', label: 'Mission', sub: 'What to build' },
    { key: 'build', label: 'Build', sub: 'Steps & hints' },
    { key: 'solution', label: 'Solution', sub: 'How it works' },
    { key: 'quiz', label: 'Quiz', sub: '5 questions' },
    { key: 'finish', label: 'Finish', sub: 'Extend & submit' }
  ];

  function sec(n, title, children, opts) {
    opts = opts || {};
    return h('section', { class: 'section-block', id: opts.id || null },
      h('div', { class: 'section-label' }, n ? h('span', { class: 'n' }, n) : null, h('h3', null, title), opts.right || null),
      children);
  }
  function card(children, cls) { return h('div', { class: 'card ' + (cls || '') }, children); }

  function teacherPanel(t, kind) {
    if (!t) return null;
    return h('div', { class: 'callout yellow' },
      h('div', { class: 'callout-icon' }, '🎓'),
      h('div', { class: 'callout-body prose' },
        h('h4', null, 'Teacher\'s explanation — how to teach this ' + (kind || 'lesson')),
        h('p', { html: md(t.overview) }),
        h('h4', { class: 'mt-2' }, 'Teaching script'),
        h('ol', null, (t.script || []).map(function (s) { return h('li', { html: md(s) }); })),
        t.questionsToAsk ? h('div', null, h('h4', { class: 'mt-2' }, 'Questions to ask'), h('ul', null, t.questionsToAsk.map(function (s) { return h('li', { html: md(s) }); }))) : null,
        t.watchFor ? h('div', null, h('h4', { class: 'mt-2' }, 'Watch out for'), h('ul', null, t.watchFor.map(function (s) { return h('li', { html: md(s) }); }))) : null,
        h('div', { class: 'grid grid-2 mt-2' },
          h('div', { class: 'callout teal', style: { background: 'var(--surface)' } }, h('div', { class: 'callout-body' }, h('h4', null, '🧭 Explorer path'), h('p', { html: md(t.explorerTips || '') }))),
          h('div', { class: 'callout purple', style: { background: 'var(--surface)' } }, h('div', { class: 'callout-body' }, h('h4', null, '⚡ Challenger path'), h('p', { html: md(t.challengerTips || '') }))))));
  }

  function mistakesList(list) {
    return h('div', { class: 'stack' }, (list || []).map(function (m) {
      return card([
        h('h4', { html: '⚠️ ' + U.inlineMd(m.title) }),
        h('div', { class: 'mistake' },
          h('div', { class: 'bad' }, h('div', { class: 'tag' }, '✖ WRONG'), h('pre', { html: JSA.highlight(m.wrong, 'js') })),
          h('div', { class: 'good' }, h('div', { class: 'tag' }, '✔ RIGHT'), h('pre', { html: JSA.highlight(m.right, 'js') }))),
        h('p', { class: 'mt-1 mb-0', html: md(m.why) })
      ], 'flat');
    }));
  }

  function questionsList(L, sid, teacher, tracks, prefixStart) {
    var wrap = h('div', { class: 'stack' });
    var n = prefixStart || 1;
    (L.practice || []).forEach(function (q) {
      var tr = q.track || 'core';
      if (tracks.indexOf(tr) === -1) return;
      wrap.appendChild(JSA.Q.render(q, { key: L.id + ':' + q.id, lessonId: L.id, sid: teacher ? null : sid, teacherView: teacher, number: 'P' + (n++) }));
    });
    return wrap;
  }

  function stepper(stages, current, maxStage, onPick, extra) {
    var el = h('nav', { class: 'stepper', 'aria-label': 'Lesson stages' });
    stages.forEach(function (s, i) {
      var b = h('button', { class: 'step' + (i === current ? ' active' : '') + (i < current || i <= (maxStage || -1) && i !== current ? ' done' : ''), 'aria-current': i === current ? 'step' : null },
        h('span', { class: 'num' }, i < current || (i <= maxStage && i !== current) ? '✓' : i + 1),
        h('span', { class: 'lbl' }, s.label, h('small', null, s.sub)));
      b.addEventListener('click', function () { onPick(i); });
      el.appendChild(b);
    });
    if (extra) el.appendChild(extra);
    return el;
  }

  /* ---------- main render ---------- */
  JSA.pages.lesson = {
    render: function (el, params) {
      var S = JSA.store;
      var id = params[0];
      var meta = JSA.syllabus.get(id);
      var L = JSA.getItem(id);
      var teacher = S.isTeacher();
      var sid = S.currentStudentId();
      var student = sid ? S.student(sid) : null;
      var runners = [];
      if (!meta) { el.appendChild(JSA.ui.empty('🔍', 'Lesson not found', 'That lesson id doesn\'t exist.', h('a', { class: 'btn btn-primary', href: '#/learn' }, 'Curriculum'))); return; }
      JSA.setTitle(JSA.syllabus.number(id) + ' ' + meta.title);
      if (!L) {
        el.appendChild(JSA.ui.empty('📦', 'This lesson\'s content didn\'t load', 'The file `content/lessons/' + id + '.js` is missing or has an error.', h('a', { class: 'btn', href: '#/learn' }, 'Back to curriculum')));
        return;
      }
      if (!teacher && sid && !S.isUnlocked(sid, id)) {
        var prev = JSA.syllabus.prev(id);
        el.appendChild(JSA.ui.empty('🔒', 'This lesson is locked', 'Finish **' + JSA.syllabus.number(prev) + ' ' + JSA.syllabus.get(prev).title + '** first — it teaches what you need here. Your teacher can unlock lessons early.',
          h('a', { class: 'btn btn-primary', href: '#/lesson/' + prev }, 'Go to previous lesson')));
        return;
      }
      var isProject = L.kind === 'project';
      var stages = (isProject ? PROJECT_STAGES : LESSON_STAGES).slice();
      if (teacher) stages.push({ key: 'teacher', label: 'Teacher', sub: 'Script & tips' });
      if (sid && !teacher) S.visitLesson(sid, id);
      var rec = sid ? S.prog(sid).lessons[id] : null;
      var stageIdx = 0;
      if (params[1]) { stages.forEach(function (s, i) { if (s.key === params[1]) stageIdx = i; }); }
      else if (rec && rec.status !== 'completed' && rec.stage) stageIdx = Math.min(rec.stage, stages.length - 1);

      var lv = JSA.syllabus.level(meta.level);
      var path = student ? student.path : 'explorer';
      var showOtherPath = false;

      /* hero */
      var completeState = sid ? S.lessonStatus(sid, id) : 'none';
      el.appendChild(h('div', { class: 'lesson-hero' },
        h('div', null,
          h('div', { class: 'row-wrap mb-1' },
            h('a', { href: '#/learn/level/' + meta.level, style: { textDecoration: 'none' } }, JSA.ui.levelChip(meta.level)),
            h('span', { class: 'pill' }, (isProject ? '🏗️ Project ' : 'Lesson ') + JSA.syllabus.number(id)),
            h('span', { class: 'pill' }, '⏱ ' + meta.minutes + ' min'),
            isProject && L.difficulty ? h('span', { class: 'pill orange' }, L.difficulty) : null,
            student ? JSA.ui.pathPill(path) : null,
            completeState === 'done' ? h('span', { class: 'pill green' }, '✓ Completed') : completeState === 'review' ? h('span', { class: 'pill orange' }, '✓ Completed · revise') : null),
          h('h1', null, (isProject && L.emoji ? L.emoji + ' ' : '') + meta.title),
          h('p', { class: 'muted mb-0' }, meta.short)),
        h('div', { class: 'row' },
          JSA.syllabus.prev(id) ? h('a', { class: 'btn btn-ghost btn-icon', href: '#/lesson/' + JSA.syllabus.prev(id), title: 'Previous lesson', html: U.icon('chevronLeft') }) : null,
          JSA.syllabus.next(id) ? h('a', { class: 'btn btn-ghost btn-icon', href: '#/lesson/' + JSA.syllabus.next(id), title: 'Next lesson', html: U.icon('chevronRight') }) : null)));

      var stepWrap = h('div');
      var body = h('div');
      el.appendChild(stepWrap);
      el.appendChild(body);

      function go(i, scroll) {
        stageIdx = i;
        runners.forEach(function (r) { r.destroy(); });
        runners = [];
        if (sid && !teacher) S.setStage(sid, id, i);
        rec = sid ? S.prog(sid).lessons[id] : null;
        U.clear(stepWrap).appendChild(stepper(stages, i, rec ? rec.maxStage : -1, function (k) { go(k, true); }));
        U.clear(body);
        var key = stages[i].key;
        var content = (isProject ? renderProjectStage : renderLessonStage)(key);
        body.appendChild(h('div', { class: 'page-enter' }, content));
        // footer nav
        var nav = h('div', { class: 'lesson-nav' },
          i > 0 ? h('button', { class: 'btn', onClick: function () { go(i - 1, true); } }, U.iconEl('chevronLeft', 16), stages[i - 1].label) : h('span'),
          i < stages.length - 1 && !(teacher && stages[i + 1].key === 'teacher' && false) ? h('button', { class: 'btn btn-primary', onClick: function () { go(i + 1, true); } }, 'Next: ' + stages[i + 1].label, U.iconEl('chevronRight', 16)) : h('span'));
        body.appendChild(nav);
        if (history.replaceState) history.replaceState(null, '', '#/lesson/' + id + '/' + key);
        if (scroll) window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      /* ---------- lesson stages ---------- */
      function renderLessonStage(key) {
        var f = h('div');
        if (key === 'learn') {
          f.appendChild(sec(1, 'Learning objectives', card(h('ul', { class: 'objective-list' }, L.objectives.map(function (o) { return h('li', { html: md(o) }); })))));
          f.appendChild(sec(2, 'Simple explanation', card([U.paras(L.explanation),
            L.keyTerms && L.keyTerms.length ? h('div', { class: 'mt-2' }, h('div', { class: 'divider-label', style: { marginTop: 0 } }, 'New words'), h('div', { class: 'terms' }, L.keyTerms.map(function (k) { return h('div', { class: 'term' }, h('b', null, k.term), h('span', { html: md(k.meaning) })); }))) : null])));
          if (L.explorer && (path === 'explorer' || teacher || showOtherPath)) {
            f.appendChild(h('div', { class: 'callout teal mb-3' }, h('div', { class: 'callout-icon' }, '🧭'), h('div', { class: 'callout-body prose' }, h('h4', null, 'Explorer corner — another way to picture it'), h('div', { html: md(L.explorer.analogy) }))));
          }
          f.appendChild(sec(3, 'Real-life example', h('div', { class: 'callout orange' }, h('div', { class: 'callout-icon', style: { fontSize: '2rem' } }, L.realLife.emoji || '🌍'), h('div', { class: 'callout-body prose' }, h('h4', null, L.realLife.title), h('p', { html: md(L.realLife.text) })))));
          f.appendChild(sec(4, 'Visual explanation', JSA.renderVisual(L.visual)));
        } else if (key === 'code') {
          f.appendChild(sec(5, 'Syntax — how to write it', h('div', { class: 'stack' }, JSA.codeBlock(L.syntax.code, { label: 'Syntax' }),
            L.syntax.notes ? card(h('ul', { class: 'prose', style: { margin: 0, paddingLeft: '1.2em' } }, L.syntax.notes.map(function (n) { return h('li', { html: md(n) }); })), 'flat') : null)));
          var ex = L.example;
          var runHost = h('div');
          f.appendChild(sec(6, 'Code example' + (ex.title ? ': ' + ex.title : ''), runHost, { right: h('span', { class: 'pill yellow', style: { marginLeft: 'auto' } }, '▶ Runnable') }));
          var runner = new JSA.ui.Runner(runHost, { js: ex.code, html: ex.html || '', css: ex.css || '', label: meta.title + ' — example', preview: ex.dom || !!ex.html ? true : 'auto' });
          runners.push(runner);
          f.appendChild(sec(7, 'Line-by-line explanation', h('div', null, L.lineByLine.map(function (x) {
            return h('div', { class: 'lbl-row' }, h('div', { class: 'lc', html: JSA.highlight(x.code, 'js') }), h('div', { class: 'le', html: md(x.explain) }));
          }))));
          f.appendChild(sec(8, 'Expected output', h('div', { class: 'stack-sm' },
            h('div', { class: 'output-box' + (ex.dom || ex.verify === false ? ' note' : '') }, ex.output),
            ex.outputNote ? h('p', { class: 'small muted mb-0', html: md(ex.outputNote) }) : null,
            h('p', { class: 'small faint mb-0' }, 'Press ▶ Run above and check that the console shows the same thing. Then change something and predict what will happen before you run it again!'))));
          f.appendChild(sec(9, 'Common mistakes', mistakesList(L.mistakes)));
          if (L.challenger && (path === 'challenger' || teacher || showOtherPath)) {
            var deeper = h('div', { class: 'callout purple' }, h('div', { class: 'callout-icon' }, '⚡'), h('div', { class: 'callout-body prose' }, h('h4', null, 'Going deeper (Challenger path)'), h('div', { html: md(L.challenger.deeper) })));
            f.appendChild(deeper);
            if (L.challenger.code) {
              var dh = h('div', { class: 'mt-2' });
              deeper.querySelector('.callout-body').appendChild(dh);
              runners.push(new JSA.ui.Runner(dh, { js: L.challenger.code, label: meta.title + ' — going deeper', preview: 'auto' }));
            }
          }
        } else if (key === 'practice') {
          var tracks = teacher ? ['core', 'explorer', 'challenger'] : ['core', path];
          f.appendChild(h('div', { class: 'callout blue mb-3' }, h('div', { class: 'callout-icon' }, '🧩'),
            h('div', { class: 'callout-body' }, h('p', null, 'Have a go at each question. Stuck? Use a ', h('b', null, '💡 Hint'), ' — they nudge you without giving it away. The full solution unlocks after you\'ve really tried (a couple of attempts and the hints).'))));
          f.appendChild(sec(11, 'Practice questions', questionsList(L, sid, teacher, tracks)));
          if (!teacher) {
            var other = path === 'challenger' ? 'explorer' : 'challenger';
            var extra = (L.practice || []).filter(function (q) { return q.track === other; });
            if (extra.length) {
              var det = h('details', { class: 'disclosure mb-3' }, h('summary', null, (other === 'challenger' ? '⚡ Want more? Challenger practice' : '🧭 Extra warm-up: Explorer practice') + ' (' + extra.length + ')'));
              var detBody = h('div', { class: 'disc-body' });
              det.appendChild(detBody);
              det.addEventListener('toggle', function () { if (det.open && !detBody.firstChild) detBody.appendChild(questionsList(L, sid, teacher, [other], 90)); });
              f.appendChild(det);
            }
          }
          f.appendChild(sec(12, 'Challenge question', JSA.Q.render(L.challenge, { key: L.id + ':' + (L.challenge.id || 'challenge'), lessonId: L.id, sid: teacher ? null : sid, teacherView: teacher, isChallenge: true, number: '★' })));
          f.appendChild(h('p', { class: 'small faint' }, '13 · Solutions: every question above has a full worked solution that unlocks after you try it.'));
        } else if (key === 'quiz') {
          f.appendChild(quizSection(L));
        } else if (key === 'summary') {
          f.appendChild(sec(15, 'Lesson summary', card(h('ul', { class: 'objective-list' }, L.summary.map(function (s) { return h('li', { html: md(s) }); })))));
          if (L.flashcards && L.flashcards.length) {
            f.appendChild(sec(null, '🃏 Flashcards from this lesson', h('div', { class: 'grid grid-auto-sm' }, L.flashcards.map(function (fc) {
              var c = h('div', { class: 'card flat hoverable', style: { minHeight: '120px' } }, h('div', { class: 'tiny faint mb-1' }, 'TAP TO FLIP'), h('div', { style: { fontWeight: 700 }, html: md(fc.front) }));
              var flipped = false;
              c.addEventListener('click', function () { flipped = !flipped; U.clear(c); c.appendChild(h('div', { class: 'tiny faint mb-1' }, flipped ? 'ANSWER' : 'TAP TO FLIP')); c.appendChild(h('div', { style: { fontWeight: flipped ? 400 : 700 }, html: md(flipped ? fc.back : fc.front) })); });
              return c;
            })), { right: h('span', { class: 'faint small', style: { marginLeft: 'auto' } }, 'They join your revision deck when you finish') }));
          }
          f.appendChild(completionCard());
        } else if (key === 'teacher') {
          f.appendChild(sec(10, 'Teacher\'s explanation', teacherPanel(L.teacher)));
          f.appendChild(teacherAnswerKey(L));
        }
        return f;
      }

      function quizSection(item) {
        var f = h('div');
        var rec2 = sid ? S.prog(sid).lessons[id] : null;
        var q = rec2 && rec2.quiz;
        f.appendChild(sec(14, 'Mini quiz', h('div', { class: 'stack' },
          h('div', { class: 'callout blue' }, h('div', { class: 'callout-icon' }, '🧠'),
            h('div', { class: 'callout-body' },
              h('p', null, '5 questions. Get it wrong the first time? You\'ll get a hint and one more try (worth ½ point).'),
              q && q.attempts ? h('p', { class: 'small' }, 'Best score so far: ', h('b', null, q.best + '%'), ' · attempts: ' + q.attempts) : null,
              teacher ? h('p', { class: 'small' }, 'Teacher mode: scores are not recorded.') : null)))));
        var host = h('div');
        f.appendChild(host);
        var items = item.quiz.map(function (qq, i) { return JSA.Q.fromQuiz(Object.assign({ _key: id + ':quiz' + i, _lesson: id }, qq)); });
        JSA.Q.runAssessment(host, items, {
          onFinish: function (pct, d) {
            if (sid && !teacher) S.recordQuiz(sid, id, pct, d.wrong);
          },
          afterActions: h('button', { class: 'btn btn-primary', onClick: function () { go(stages.findIndex(function (s) { return s.key === (isProject ? 'finish' : 'summary'); }), true); } }, isProject ? 'Finish project' : 'Wrap up lesson', U.iconEl('arrowRight', 16))
        });
        return f;
      }

      function completionCard() {
        var r = sid ? S.prog(sid).lessons[id] : null;
        var quizDone = r && r.quiz && r.quiz.attempts;
        var done = r && r.status === 'completed';
        var nextId = JSA.syllabus.next(id);
        if (teacher) {
          return card([h('h3', null, 'Teacher view'), h('p', { class: 'muted' }, 'Students complete lessons from their own profiles. You can unlock or assign lessons from the Assign page.'),
            nextId ? h('a', { class: 'btn btn-primary', href: '#/lesson/' + nextId }, 'Next lesson', U.iconEl('arrowRight', 16)) : null], 'card-pad-lg');
        }
        var c = h('div', { class: 'card card-pad-lg center', style: { borderColor: done ? 'var(--green)' : 'var(--border)' } });
        if (done) {
          c.appendChild(h('div', { style: { fontSize: '2.6rem' } }, '🎉'));
          c.appendChild(h('h2', null, isProject ? 'Project complete!' : 'Lesson complete!'));
          c.appendChild(h('p', { class: 'muted' }, r.quiz && r.quiz.best < 60 ? 'Your quiz score was a bit low, so this lesson is on your revision list. Retake the quiz any time to improve it!' : 'Brilliant work. Your flashcards are now in your revision deck.'));
          c.appendChild(h('div', { class: 'btn-row', style: { justifyContent: 'center' } },
            nextId ? h('a', { class: 'btn btn-primary btn-lg', href: '#/lesson/' + nextId }, 'Next: ' + JSA.syllabus.get(nextId).title, U.iconEl('arrowRight', 18)) : h('a', { class: 'btn btn-primary btn-lg', href: '#/achievements' }, '🎓 See your achievements'),
            h('a', { class: 'btn', href: '#/' }, 'Dashboard')));
        } else {
          c.appendChild(h('div', { style: { fontSize: '2.4rem' } }, quizDone ? '🏁' : '🧠'));
          c.appendChild(h('h2', null, quizDone ? 'Ready to finish?' : 'Almost there!'));
          c.appendChild(h('p', { class: 'muted' }, quizDone ? 'You\'ve taken the quiz. Mark this ' + (isProject ? 'project' : 'lesson') + ' complete to earn XP and unlock the next one.' : 'Take the mini quiz first — it shows you (and your teacher) what you\'ve understood.'));
          var btn = h('button', { class: 'btn btn-success btn-lg', disabled: !quizDone }, U.iconEl('check', 18), isProject ? 'I built it — complete project' : 'Complete lesson');
          btn.addEventListener('click', function () {
            S.completeLesson(sid, id);
            go(stageIdx, false);
          });
          c.appendChild(h('div', { class: 'btn-row', style: { justifyContent: 'center' } }, btn,
            !quizDone ? h('button', { class: 'btn', onClick: function () { go(stages.findIndex(function (s) { return s.key === 'quiz'; }), true); } }, 'Go to quiz') : null));
        }
        return c;
      }

      function teacherAnswerKey(item) {
        var rows = [];
        (item.practice || []).forEach(function (q, i) {
          var ans = q.type === 'mcq' || q.type === 'error' || (q.type === 'predict' && q.options) ? 'ABCDEFG'[q.answer] + ') ' + q.options[q.answer]
            : q.type === 'tf' ? (q.answer ? 'True' : 'False')
              : q.type === 'fill' ? q.blanks.map(function (b) { return b[0]; }).join(' · ')
                : q.type === 'predict' ? q.answer : q.type === 'code' ? (q.check ? 'Output: ' + q.check.output : 'See solution code') : 'Model answer below';
          rows.push(h('tr', null, h('td', null, 'P' + (i + 1)), h('td', null, h('span', { class: 'pill' }, JSA.Q.TYPE_LABEL[q.type][0]), ' ', q.track && q.track !== 'core' ? h('span', { class: 'pill ' + (q.track === 'explorer' ? 'teal' : 'purple') }, q.track) : null), h('td', { html: md(q.q) }), h('td', { class: 'mono small', style: { whiteSpace: 'pre-wrap' } }, ans)));
        });
        (item.quiz || []).forEach(function (q, i) {
          rows.push(h('tr', null, h('td', null, 'Q' + (i + 1)), h('td', null, h('span', { class: 'pill blue' }, 'Quiz')), h('td', { html: md(q.q) }), h('td', { class: 'small', html: md('ABCD'[q.answer] + ') ' + q.options[q.answer]) })));
        });
        return sec(13, 'Answer key (teacher only)', h('div', { class: 'table-wrap' }, h('table', { class: 'table' }, h('thead', null, h('tr', null, h('th', null, '#'), h('th', null, 'Type'), h('th', null, 'Question'), h('th', null, 'Answer'))), h('tbody', null, rows))));
      }

      /* ---------- project stages ---------- */
      function renderProjectStage(key) {
        var f = h('div');
        var prec = sid ? S.projectRec(sid, id) : null;
        if (key === 'brief') {
          f.appendChild(h('div', { class: 'callout yellow mb-3' }, h('div', { class: 'callout-icon', style: { fontSize: '2rem' } }, L.emoji || '🚀'), h('div', { class: 'callout-body prose' }, h('h4', null, 'Your mission'), h('p', { html: md(L.story) }))));
          f.appendChild(sec(1, 'Project objective', card([h('p', { html: md(L.objective) }), h('div', { class: 'row-wrap' }, h('span', { class: 'faint small' }, 'Skills you\'ll use:'), (L.concepts || []).map(function (c) { return h('span', { class: 'pill blue' }, c); }))])));
          var reqs = (prec && prec.reqs) || {};
          var reqList = h('div', null, L.requirements.map(function (r, i) {
            var cb = h('input', { type: 'checkbox', checked: !!reqs[i], disabled: !sid || teacher });
            cb.addEventListener('change', function () { reqs[i] = cb.checked; S.setProjectField(sid, id, 'reqs', reqs); });
            return h('label', { class: 'req-item' }, cb, h('span', { html: md(r) }));
          }));
          f.appendChild(sec(2, 'Requirements checklist', card([reqList, h('p', { class: 'tiny faint mb-0 mt-1' }, 'Tick each one off as your project does it.')])));
          f.appendChild(h('div', { class: 'grid grid-2' },
            h('div', { class: 'callout teal' }, h('div', { class: 'callout-icon' }, '🧭'), h('div', { class: 'callout-body' }, h('h4', null, 'Explorer path'), h('p', { html: md(L.explorer.note) }))),
            h('div', { class: 'callout purple' }, h('div', { class: 'callout-icon' }, '⚡'), h('div', { class: 'callout-body' }, h('h4', null, 'Challenger path'), h('p', { html: md(L.challenger.note) })))));
        } else if (key === 'build') {
          f.appendChild(h('div', { class: 'card mb-3', style: { borderColor: 'var(--accent-strong)' } },
            h('div', { class: 'row-wrap between' },
              h('div', null, h('h3', { class: 'mb-0' }, '🛠️ Your project workspace'), h('p', { class: 'muted small mb-0' }, prec && prec.code ? 'Your code is saved — last saved ' + U.relTime(prec.savedAt) + '.' : 'Opens the starter code in the playground. Your work saves automatically.')),
              h('a', { class: 'btn btn-primary', href: '#/playground/project/' + id }, U.iconEl('code', 16), prec && prec.code ? 'Continue building' : 'Open starter code'))));
          f.appendChild(sec(3, 'Step-by-step instructions', h('div', { class: 'stack-sm' }, L.steps.map(function (s, i) {
            var d = h('details', { class: 'disclosure' }, h('summary', null, h('span', { class: 'pill yellow' }, 'Step ' + (i + 1)), h('span', { html: U.inlineMd(s.title) })),
              h('div', { class: 'disc-body prose' }, h('p', { html: md(s.text) }), s.code ? JSA.codeBlock(s.code, { label: 'Snippet' }) : null));
            if (i === 0) d.open = true;
            return d;
          }))));
          f.appendChild(sec(4, 'Starter code', h('div', { class: 'stack-sm' },
            L.starter.html ? JSA.codeBlock(L.starter.html, { lang: 'html', label: 'HTML' }) : null,
            L.starter.css ? h('details', { class: 'disclosure' }, h('summary', null, 'Starter CSS (styles are done for you)'), h('div', { class: 'disc-body' }, JSA.codeBlock(L.starter.css, { lang: 'css', label: 'CSS' }))) : null,
            JSA.codeBlock(L.starter.js, { label: 'JavaScript' }))));
          var hintsShown = teacher ? L.hints.length : ((prec && prec.hintsShown) || 0);
          var hintHost = h('div', { class: 'stack-sm' });
          var hintBtn = h('button', { class: 'btn btn-soft' });
          function drawHints() {
            U.clear(hintHost);
            for (var i = 0; i < hintsShown; i++) hintHost.appendChild(h('div', { class: 'feedback hint', style: { marginTop: 0 } }, h('h5', null, '💡 Hint ' + (i + 1)), h('div', { html: md(L.hints[i]) })));
            hintBtn.innerHTML = U.icon('bulb', 16) + (hintsShown < L.hints.length ? ' Show hint ' + (hintsShown + 1) + ' of ' + L.hints.length : ' All hints shown');
            hintBtn.disabled = hintsShown >= L.hints.length;
          }
          hintBtn.addEventListener('click', function () { hintsShown++; if (sid && !teacher) S.setProjectField(sid, id, 'hintsShown', hintsShown); drawHints(); });
          drawHints();
          f.appendChild(sec(5, 'Hints', h('div', { class: 'stack-sm' }, h('p', { class: 'muted small mb-0' }, 'Try each step yourself first. Reveal hints one at a time only when you\'re stuck.'), hintHost, h('div', null, hintBtn))));
        } else if (key === 'solution') {
          var reqs2 = (prec && prec.reqs) || {};
          var ticked = Object.keys(reqs2).filter(function (k) { return reqs2[k]; }).length;
          var hintsAll = prec && prec.hintsShown >= L.hints.length;
          var unlocked = teacher || (prec && prec.solutionUnlocked) || ticked >= Math.ceil(L.requirements.length / 2) || hintsAll || S.lessonStatus(sid, id) !== 'none' && S.prog(sid).lessons[id] && S.prog(sid).lessons[id].status === 'completed';
          if (!unlocked) {
            f.appendChild(card([h('div', { class: 'center' }, h('div', { style: { fontSize: '2.4rem' } }, '🧗'), h('h2', null, 'Have a go first!'),
              h('p', { class: 'muted' }, 'Programmers learn most by struggling a little. The full solution unlocks when you\'ve ticked off at least half the requirements, or used all the hints.'),
              h('div', { class: 'btn-row', style: { justifyContent: 'center' } },
                h('a', { class: 'btn btn-primary', href: '#/playground/project/' + id }, 'Keep building'),
                h('button', {
                  class: 'btn btn-ghost', onClick: function () {
                    JSA.ui.confirm('Unlock the solution?', 'It\'s best to try on your own first. Your teacher will see that you unlocked it early. Unlock anyway?', 'Unlock solution').then(function (ok) {
                      if (ok) { S.setProjectField(sid, id, 'solutionUnlocked', true); go(stageIdx, false); }
                    });
                  }
                }, 'I\'m really stuck')))], 'card-pad-lg'));
            return f;
          }
          var demo = h('div');
          f.appendChild(sec(6, 'Complete solution — try it!', h('div', { class: 'stack-sm' }, demo,
            h('div', { class: 'btn-row' }, h('button', { class: 'btn btn-sm', onClick: function () { JSA.openInPlayground({ title: meta.title + ' (solution)', html: L.solution.html, css: L.solution.css, js: L.solution.js }); } }, U.iconEl('external', 14), 'Open solution in Playground')))));
          runners.push(new JSA.ui.Runner(demo, { js: L.solution.js, html: L.solution.html || '', css: L.solution.css || '', editable: true, openInPlayground: false, preview: L.consoleOnly ? 'auto' : true, label: meta.title }));
          if (L.solution.output && L.consoleOnly) f.appendChild(sec(null, 'Expected output', h('div', { class: 'output-box' }, L.solution.output)));
          var codeTabs = h('div', { class: 'stack-sm' },
            L.solution.html ? h('details', { class: 'disclosure' }, h('summary', null, 'Solution HTML'), h('div', { class: 'disc-body' }, JSA.codeBlock(L.solution.html, { lang: 'html', label: 'HTML' }))) : null,
            L.solution.css ? h('details', { class: 'disclosure' }, h('summary', null, 'Solution CSS'), h('div', { class: 'disc-body' }, JSA.codeBlock(L.solution.css, { lang: 'css', label: 'CSS' }))) : null);
          if (codeTabs.children.length) f.appendChild(codeTabs);
          f.appendChild(sec(7, 'How the solution works', h('div', { class: 'stack' }, L.explanation.map(function (e) {
            return card([h('h4', { html: U.inlineMd(e.title) }), h('div', { class: 'prose', html: md(e.text) }), e.code ? h('div', { class: 'mt-1' }, JSA.codeBlock(e.code)) : null], 'flat');
          }))));
          f.appendChild(sec(8, 'Common mistakes', mistakesList(L.mistakes)));
        } else if (key === 'quiz') {
          f.appendChild(quizSection(L));
        } else if (key === 'finish') {
          f.appendChild(sec(9, 'Summary', card(h('ul', { class: 'objective-list' }, L.summary.map(function (s) { return h('li', { html: md(s) }); })))));
          f.appendChild(sec(10, 'Extension challenges', h('div', { class: 'grid grid-auto' }, L.extensions.map(function (x, i) {
            return h('div', { class: 'card flat' }, h('div', { class: 'pill purple mb-1' }, '🚀 Extension ' + (i + 1)), h('div', { html: md(x) }));
          }))));
          f.appendChild(completionCard());
        } else if (key === 'teacher') {
          f.appendChild(sec(null, 'Teacher\'s explanation', teacherPanel(L.teacher, 'project')));
          if (sid) {
            var pr = S.projectRec(sid, id);
            f.appendChild(sec(null, 'Student\'s saved code (' + S.student(sid).name + ')', pr && pr.code ? h('div', { class: 'stack-sm' }, JSA.codeBlock(pr.code.js || '', { label: 'Their JavaScript' }),
              h('button', { class: 'btn btn-sm', onClick: function () { JSA.openInPlayground({ title: S.student(sid).name + ' — ' + meta.title, html: pr.code.html, css: pr.code.css, js: pr.code.js }); } }, 'Open their code in Playground')) : h('p', { class: 'muted' }, 'No saved code yet.')));
          }
        }
        return f;
      }

      /* path toggle for students */
      if (!teacher && sid) {
        var toggle = h('label', { class: 'check small faint', style: { marginBottom: '10px' } }, h('input', { type: 'checkbox' }), 'Also show the other path\'s extra explanations');
        toggle.querySelector('input').addEventListener('change', function (e) { showOtherPath = e.target.checked; go(stageIdx, false); });
        if (!isProject) el.insertBefore(h('div', { class: 'row between' }, h('span'), toggle), stepWrap);
      }
      go(stageIdx, false);
      return function () { runners.forEach(function (r) { r.destroy(); }); };
    }
  };
})();
