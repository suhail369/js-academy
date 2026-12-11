/* Teacher mode: overview, student reports, assignments, question bank,
   submissions review */
(function () {
  'use strict';
  var JSA = window.JSA;
  var U = JSA.util;
  var h = U.h;
  var md = U.md;
  var S = function () { return JSA.store; };

  function pendingSubmissions() {
    var out = [];
    var st = S();
    st.studentIds().forEach(function (sid) {
      var p = st.prog(sid);
      Object.keys(p.homework).forEach(function (aid) {
        var hw = p.homework[aid];
        var rev = st.teacher().reviews[sid + ':' + aid];
        if (hw.status === 'submitted' && (!rev || rev.at < hw.submittedAt)) out.push({ sid: sid, aid: aid, hw: hw });
      });
      Object.keys(p.answers).forEach(function (k) {
        var a = p.answers[k];
        if (a.pending && a.type === 'open' && !(st.teacher().reviews[sid + ':' + k])) out.push({ sid: sid, key: k, ans: a });
      });
    });
    return out;
  }
  JSA.teacherPendingCount = function () { return pendingSubmissions().length; };

  function head(el, eyebrow, title, text, right) {
    el.appendChild(h('div', { class: 'page-head' }, h('div', { class: 'grow' }, h('div', { class: 'eyebrow' }, eyebrow), h('h1', null, title), text ? h('p', null, text) : null), right || null));
  }
  function tabs(active) {
    var items = [['', 'Overview'], ['students', 'Student reports'], ['assign', 'Assign work'], ['questions', 'Question bank'], ['submissions', 'Submissions']];
    return h('div', { class: 'tabs mb-3' }, items.map(function (t) { return h('a', { class: 'tab' + (t[0] === active ? ' active' : ''), href: '#/teacher' + (t[0] ? '/' + t[0] : ''), style: { textDecoration: 'none' } }, t[1]); }));
  }
  function qLabel(q) { return (JSA.Q.TYPE_LABEL[q.type] || ['Question'])[0]; }
  function plainQ(s) { return String(s || '').replace(/[`*_]/g, '').slice(0, 110); }

  /* ================= overview ================= */
  function overview(el) {
    var st = S();
    head(el, '🎓 Teacher mode', 'Class overview', 'Both students side by side. Progress is based on their real answers — use it to decide what to teach, revise or speed up.');
    el.appendChild(tabs(''));
    var cards = h('div', { class: 'grid grid-2' });
    st.studentIds().forEach(function (sid) {
      var s = st.student(sid);
      var x = JSA.game.stats(sid);
      var weak = JSA.game.weakTopics(sid).slice(0, 3);
      var sug = JSA.game.pathSuggestion(sid);
      var next = x.nextId ? JSA.syllabus.get(x.nextId) : null;
      cards.appendChild(h('div', { class: 'card stack' },
        h('div', { class: 'row' }, h('span', { class: 'avatar lg' }, s.avatar), h('div', { class: 'grow' }, h('h2', { class: 'mb-0' }, s.name), h('div', { class: 'small faint' }, 'Age ' + s.age + ' · ' + x.rank.emoji + ' ' + x.rank.name + ' · last active ' + U.relTime(x.lastActive))), JSA.ui.pathPill(s.path)),
        h('div', { class: 'row' }, JSA.ui.ring(x.pct, 74, 8, x.pct + '%'),
          h('div', { class: 'grid grid-2 grow', style: { gap: '8px' } },
            h('div', null, h('div', { class: 'stat-value' }, x.lessonsDone + ' / ' + x.projectsDone), h('div', { class: 'tiny faint' }, 'Lessons / projects')),
            h('div', null, h('div', { class: 'stat-value' }, x.avgQuiz === null ? '—' : x.avgQuiz + '%'), h('div', { class: 'tiny faint' }, 'Avg quiz')),
            h('div', null, h('div', { class: 'stat-value' }, x.accuracy === null ? '—' : x.accuracy + '%'), h('div', { class: 'tiny faint' }, 'Right first time')),
            h('div', null, h('div', { class: 'stat-value' }, x.streak.current + '🔥'), h('div', { class: 'tiny faint' }, x.xp + ' XP')))),
        next ? h('div', { class: 'small' }, h('b', null, 'Up next: '), JSA.syllabus.number(x.nextId) + ' ' + next.title) : null,
        sug ? h('div', { class: 'callout ' + (sug.to === 'challenger' ? 'purple' : 'teal'), style: { padding: '10px 12px' } }, h('div', { class: 'callout-body small' }, h('b', null, 'Path suggestion: ' + (sug.to === 'challenger' ? '⚡ Challenger' : '🧭 Explorer') + '. '), sug.reason, ' ',
          h('button', { class: 'btn btn-sm mt-1', onClick: function () { st.updateStudent(sid, { path: sug.to }); JSA.ui.toast('Path changed', s.name + ' is now on the ' + sug.to + ' path.', { icon: '🔀' }); JSA.rerender(); } }, 'Switch path'))) : null,
        h('div', null, h('div', { class: 'small', style: { fontWeight: 700 } }, 'Needs revision'),
          weak.length ? h('ul', { class: 'small', style: { margin: '4px 0 0', paddingLeft: '1.2em' } }, weak.map(function (w) { return h('li', null, JSA.syllabus.number(w.id) + ' ' + JSA.syllabus.get(w.id).title + ' — ' + (w.reasons.join(', ') || 'unfinished')); })) : h('div', { class: 'small faint' }, 'Nothing flagged.')),
        h('div', { class: 'btn-row' }, h('a', { class: 'btn btn-sm btn-primary', href: '#/teacher/students/' + sid }, 'Full report'), h('a', { class: 'btn btn-sm', href: '#/teacher/assign?sid=' + sid }, 'Assign work'))));
    });
    el.appendChild(cards);

    var pend = pendingSubmissions().length;
    if (pend) el.appendChild(h('div', { class: 'callout orange mt-3' }, h('div', { class: 'callout-icon' }, '📬'), h('div', { class: 'callout-body' }, h('p', null, h('b', null, pend + ' item(s) waiting for review. '), h('a', { href: '#/teacher/submissions' }, 'Review submissions →')))));

    /* progress matrix */
    var matrix = h('div', { class: 'matrix' });
    JSA.SYLLABUS.forEach(function (lv) {
      st.studentIds().forEach(function (sid, i) {
        matrix.appendChild(h('div', { class: 'matrix-row' },
          h('div', { class: 'small ellipsis' }, i === 0 ? h('b', null, lv.emoji + ' L' + lv.n + ' ') : h('span', { style: { opacity: 0 } }, lv.emoji + ' L' + lv.n + ' '), st.student(sid).avatar),
          h('div', { class: 'matrix-cells' }, lv.lessons.map(function (l) {
            var status = st.lessonStatus(sid, l.id);
            var rec = st.prog(sid).lessons[l.id];
            var q = rec && rec.quiz && rec.quiz.attempts ? rec.quiz.best : null;
            var bg = status === 'done' ? 'var(--green)' : status === 'review' ? 'var(--orange)' : status === 'started' ? 'var(--blue)' : 'var(--surface-3)';
            return h('a', { href: '#/lesson/' + l.id, title: st.student(sid).name + ' · ' + JSA.syllabus.number(l.id) + ' ' + l.title + ' · ' + status + (q !== null ? ' · quiz ' + q + '%' : ''), style: { width: '18px', height: '18px', borderRadius: '5px', background: bg, display: 'block', outline: l.type === 'project' ? '2px solid var(--accent-strong)' : null, outlineOffset: '-2px' } });
          }))));
      });
    });
    el.appendChild(h('section', { class: 'section-block mt-3' }, h('div', { class: 'section-label' }, h('h3', null, '🧩 Progress matrix')),
      h('div', { class: 'card' }, h('div', { class: 'row-wrap small faint mb-2' }, h('span', null, '🟩 completed'), h('span', null, '🟧 completed, needs revision (quiz < 60%)'), h('span', null, '🟦 in progress'), h('span', null, '⬜ not started'), h('span', null, 'Yellow border = project')), matrix)));
  }

  /* ================= student report ================= */
  function studentReport(el, sid) {
    var st = S();
    var s = st.student(sid);
    if (!s) { el.appendChild(JSA.ui.empty('🔍', 'Student not found', '')); return; }
    var p = st.prog(sid);
    var x = JSA.game.stats(sid);
    head(el, '🎓 Student report', s.avatar + ' ' + s.name, 'Age ' + s.age + ' · ' + x.rank.name + ' · ' + x.xp + ' XP · joined the course ' + U.fmtDate(U.parseDay(st.settings().courseStart)),
      h('div', { class: 'btn-row' },
        h('button', { class: 'btn btn-sm', onClick: function () { st.setViewAs(sid); JSA.go('#/learn'); } }, U.iconEl('eye', 15), 'View course as ' + s.name),
        h('button', { class: 'btn btn-sm', onClick: function () { window.print(); } }, U.iconEl('print', 15), 'Print')));
    el.appendChild(tabs('students'));
    el.appendChild(h('div', { class: 'row-wrap mb-3' }, st.studentIds().map(function (id) { return h('a', { class: 'btn btn-sm ' + (id === sid ? 'btn-primary' : ''), href: '#/teacher/students/' + id }, st.student(id).avatar + ' ' + st.student(id).name); })));

    /* path + settings */
    var pathSel = h('select', { class: 'select', style: { maxWidth: '260px' } }, h('option', { value: 'explorer', selected: s.path === 'explorer' }, '🧭 Explorer path'), h('option', { value: 'challenger', selected: s.path === 'challenger' }, '⚡ Challenger path'));
    pathSel.addEventListener('change', function () { st.updateStudent(sid, { path: pathSel.value }); JSA.ui.toast('Path updated', s.name + ': ' + pathSel.value, { icon: '🔀' }); });
    var unlockSel = h('select', { class: 'select', style: { maxWidth: '320px' } }, JSA.syllabus.all().map(function (l) { return h('option', { value: l.id }, JSA.syllabus.number(l.id) + ' ' + l.title); }));
    var sug = JSA.game.pathSuggestion(sid);
    el.appendChild(h('div', { class: 'grid grid-2' },
      h('div', { class: 'card stack-sm' }, h('h3', { class: 'mb-0' }, 'Learning path'), pathSel,
        h('p', { class: 'small muted mb-0' }, sug ? 'Suggestion: ' + sug.to + ' — ' + sug.reason : 'No change suggested — current path fits the recent results.')),
      h('div', { class: 'card stack-sm' }, h('h3', { class: 'mb-0' }, 'Unlock lessons early'), h('div', { class: 'row-wrap' }, unlockSel,
        h('button', { class: 'btn btn-sm', onClick: function () { st.unlockUpTo(sid, unlockSel.value); JSA.ui.toast('Unlocked', 'Everything up to ' + JSA.syllabus.number(unlockSel.value) + ' is open for ' + s.name + '.', { icon: '🔓' }); } }, U.iconEl('unlock', 15), 'Unlock up to here')),
        h('p', { class: 'small muted mb-0' }, 'Useful if they already know a topic. Lessons normally unlock in order.'))));

    /* stats strip */
    el.appendChild(h('div', { class: 'grid grid-4 mt-3' },
      [['Course complete', x.pct + '%'], ['Average quiz', x.avgQuiz === null ? '—' : x.avgQuiz + '%'], ['Right first time', x.accuracy === null ? '—' : x.accuracy + '%'], ['Streak (best)', x.streak.current + ' (' + x.streak.best + ')']].map(function (a) {
        return h('div', { class: 'card stat' }, h('div', null, h('div', { class: 'stat-value' }, a[1]), h('div', { class: 'stat-label' }, a[0])));
      })));

    /* weak topics */
    var weak = JSA.game.weakTopics(sid);
    el.appendChild(h('section', { class: 'section-block mt-3' }, h('div', { class: 'section-label' }, h('h3', null, '🔁 Revision needed')),
      weak.length ? h('div', { class: 'table-wrap' }, h('table', { class: 'table' }, h('thead', null, h('tr', null, h('th', null, 'Lesson'), h('th', null, 'Why'), h('th', null, 'Priority'), h('th', null, ''))),
        h('tbody', null, weak.map(function (w) {
          return h('tr', null, h('td', null, JSA.syllabus.number(w.id) + ' ' + JSA.syllabus.get(w.id).title), h('td', { class: 'small' }, w.reasons.join(' · ') + (w.unfinished ? (w.reasons.length ? ' · ' : '') + 'unfinished' : '')),
            h('td', null, h('span', { class: 'pill ' + (w.weight >= 4 ? 'red' : w.weight >= 2 ? 'orange' : 'yellow') }, w.weight >= 4 ? 'High' : w.weight >= 2 ? 'Medium' : 'Low')),
            h('td', null, h('a', { class: 'btn btn-sm', href: '#/teacher/assign?sid=' + sid + '&lesson=' + w.id }, 'Assign revision')));
        })))) : JSA.ui.empty('💪', 'No weak topics', 'Nothing flagged from quizzes or answers.')));

    /* lessons table */
    var rows = JSA.syllabus.all().filter(function (l) { return p.lessons[l.id]; }).map(function (l) {
      var r = p.lessons[l.id];
      var q = r.quiz;
      return h('tr', null, h('td', null, h('a', { href: '#/lesson/' + l.id }, JSA.syllabus.number(l.id) + ' ' + l.title)),
        h('td', null, r.status === 'completed' ? h('span', { class: 'pill green' }, 'Done') : h('span', { class: 'pill blue' }, 'Stage ' + ((r.stage || 0) + 1))),
        h('td', null, q && q.attempts ? q.best + '%' : '—'), h('td', null, q ? q.attempts : 0), h('td', { class: 'faint small' }, r.completedAt ? U.fmtDate(r.completedAt) : U.relTime(r.lastVisit)));
    });
    el.appendChild(h('section', { class: 'section-block' }, h('div', { class: 'section-label' }, h('h3', null, '📚 Lessons & quiz scores')),
      rows.length ? h('div', { class: 'table-wrap' }, h('table', { class: 'table' }, h('thead', null, h('tr', null, h('th', null, 'Lesson'), h('th', null, 'Status'), h('th', null, 'Best quiz'), h('th', null, 'Attempts'), h('th', null, 'When'))), h('tbody', null, rows)))
        : JSA.ui.empty('📖', 'No lessons started yet', '')));

    /* incorrect answers */
    var wrong = Object.keys(p.answers).filter(function (k) { return p.answers[k].wrongCount > 0 || p.answers[k].correct === false; })
      .sort(function (a, b) { return (p.answers[b].at || 0) - (p.answers[a].at || 0); }).slice(0, 40);
    var wl = h('div', { class: 'stack-sm' });
    wrong.forEach(function (k) {
      var a = p.answers[k];
      var q = k.indexOf('hw:') === 0 ? JSA.itemQuestion({ key: k.split(':').slice(2).join(':') }) : k.indexOf('custom:') === 0 ? JSA.itemQuestion({ key: k }) : JSA.questionByKey(k);
      var lid = a.lessonId || k.split(':')[0];
      var meta = JSA.syllabus.get(lid);
      var det = h('details', { class: 'disclosure' }, h('summary', null,
        h('span', { class: 'pill ' + (a.correct === true ? 'green' : 'red') }, a.correct === true ? 'Fixed later' : 'Still wrong'),
        h('span', { class: 'small' }, (meta ? JSA.syllabus.number(lid) + ' · ' : '') + (q ? qLabel(q) + ': ' + plainQ(q.q) : k)),
        h('span', { class: 'tiny faint', style: { marginLeft: 'auto' } }, a.wrongCount + ' wrong · ' + (a.hintsUsed || 0) + ' hints' + (a.revealed ? ' · solution viewed' : ''))));
      var body = h('div', { class: 'disc-body' });
      det.appendChild(body);
      det.addEventListener('toggle', function () {
        if (!det.open || body.firstChild) return;
        if (a.answer !== undefined && a.answer !== null && a.answer !== '') body.appendChild(h('div', { class: 'mb-2' }, h('div', { class: 'tiny faint mb-1' }, 'Their last answer'), JSA.codeBlock(typeof a.answer === 'string' ? a.answer : JSON.stringify(a.answer), { lang: 'js', label: 'Answer' })));
        if (q) body.appendChild(JSA.Q.render(q, { key: k, sid: null, teacherView: true }));
      });
      wl.appendChild(det);
    });
    el.appendChild(h('section', { class: 'section-block' }, h('div', { class: 'section-label' }, h('h3', null, '❌ Incorrect answers'), h('span', { class: 'faint small', style: { marginLeft: 'auto' } }, 'Most recent first')),
      wrong.length ? wl : JSA.ui.empty('✅', 'No incorrect answers recorded', '')));

    /* notes */
    var notes = h('textarea', { class: 'textarea', rows: 4, placeholder: 'Private teacher notes about ' + s.name + '…' }, st.teacher().notes[sid] || '');
    notes.addEventListener('input', U.debounce(function () { st.teacher().notes[sid] = notes.value; st.teacherCommit(); }, 500));
    el.appendChild(h('section', { class: 'section-block' }, h('div', { class: 'section-label' }, h('h3', null, '🗒️ Teacher notes')), notes, h('div', { class: 'tiny faint mt-1' }, 'Saved automatically. Students can\'t see these.')));
  }

  /* ================= assign ================= */
  function assign(el, query) {
    var st = S();
    var T = st.teacher();
    head(el, '🎓 Teacher mode', 'Assign lessons & homework', 'Assigned lessons unlock automatically for the student and appear on their dashboard.');
    el.appendChild(tabs('assign'));

    function studentChecks(pre) {
      var wrap = h('div', { class: 'row-wrap' });
      st.studentIds().forEach(function (id) {
        wrap.appendChild(h('label', { class: 'check' }, h('input', { type: 'checkbox', value: id, checked: !pre || pre === id }), st.student(id).avatar + ' ' + st.student(id).name));
      });
      wrap.read = function () { return Array.prototype.slice.call(wrap.querySelectorAll('input:checked')).map(function (i) { return i.value; }); };
      return wrap;
    }
    function lessonSelect(sel) {
      return h('select', { class: 'select' }, JSA.SYLLABUS.map(function (lv) {
        return h('optgroup', { label: 'Level ' + lv.n + ': ' + lv.title }, lv.lessons.map(function (l) { return h('option', { value: l.id, selected: l.id === sel }, JSA.syllabus.number(l.id) + ' ' + l.title); }));
      }));
    }

    /* lesson assignment */
    var ls = lessonSelect(query.lesson);
    var lsStu = studentChecks(query.sid);
    var lsDue = h('input', { class: 'input', type: 'date' });
    var lessonForm = h('div', { class: 'card stack' }, h('h3', { class: 'mb-0' }, '📖 Assign a lesson'),
      h('div', { class: 'field' }, h('label', null, 'Lesson'), ls),
      h('div', { class: 'form-grid' }, h('div', { class: 'field' }, h('label', null, 'Students'), lsStu), h('div', { class: 'field' }, h('label', null, 'Due (optional)'), lsDue)),
      h('div', null, h('button', {
        class: 'btn btn-primary', onClick: function () {
          var who = lsStu.read();
          if (!who.length) { JSA.ui.toast('Pick a student', '', { icon: '⚠️' }); return; }
          var m = JSA.syllabus.get(ls.value);
          T.assignments.unshift({ id: U.uid('as'), type: 'lesson', lessonId: ls.value, title: JSA.syllabus.number(ls.value) + ' ' + m.title, students: who, due: lsDue.value || null, createdAt: Date.now() });
          st.teacherCommit();
          JSA.ui.toast('Lesson assigned', m.title, { icon: '📬' });
          JSA.rerender();
        }
      }, U.iconEl('send', 16), 'Assign lesson')));

    /* homework builder */
    var picked = [];
    var hwTitle = h('input', { class: 'input', placeholder: 'e.g. Loops practice — week 9' });
    var hwInstr = h('textarea', { class: 'textarea', rows: 2, placeholder: 'Instructions for the students (optional)' });
    var hwTask = h('textarea', { class: 'textarea', rows: 3, placeholder: 'Optional extra task, e.g. "Write a program that prints the 7 times table using a for loop."' });
    var hwTaskType = h('select', { class: 'select' }, h('option', { value: 'code' }, 'Answer with code (editor + Run)'), h('option', { value: 'text' }, 'Answer in words'));
    var hwStarter = h('textarea', { class: 'textarea mono', rows: 3, placeholder: '// Optional starter code' });
    var hwStu = studentChecks(query.sid);
    var hwDue = h('input', { class: 'input', type: 'date', value: U.dayKey(U.addDays(new Date(), 7)) });
    var pickedList = h('div', { class: 'stack-sm' });
    var srcLesson = lessonSelect(query.lesson);
    var qList = h('div', { class: 'stack-sm', style: { maxHeight: '340px', overflow: 'auto' } });
    function drawPicked() {
      U.clear(pickedList);
      if (!picked.length) pickedList.appendChild(h('div', { class: 'small faint' }, 'No questions added yet — pick some below, or just set a task.'));
      picked.forEach(function (ref, i) {
        var q = JSA.itemQuestion(ref);
        pickedList.appendChild(h('div', { class: 'task' }, h('span', { class: 'tcheck' }, i + 1), h('div', { class: 'grow small' }, q ? qLabel(q) + ': ' + plainQ(q.q) : ref.key),
          h('button', { class: 'btn btn-sm btn-ghost btn-icon', html: U.icon('x', 14), title: 'Remove', onClick: function () { picked.splice(i, 1); drawPicked(); drawQs(); } })));
      });
    }
    function addRow(key, q, label) {
      var has = picked.some(function (r) { return r.key === key; });
      return h('div', { class: 'task' }, h('span', { class: 'pill' }, label), h('div', { class: 'grow small' }, qLabel(q) + ': ' + plainQ(q.q)),
        h('button', { class: 'btn btn-sm', disabled: has, onClick: function () { picked.push({ key: key }); drawPicked(); drawQs(); } }, has ? 'Added' : 'Add'));
    }
    function drawQs() {
      U.clear(qList);
      var it = JSA.getItem(srcLesson.value);
      if (!it) { qList.appendChild(h('div', { class: 'small faint' }, 'Content not loaded.')); return; }
      (it.practice || []).forEach(function (q) { qList.appendChild(addRow(it.id + ':' + q.id, q, q.track && q.track !== 'core' ? q.track : 'practice')); });
      if (it.challenge) qList.appendChild(addRow(it.id + ':' + (it.challenge.id || 'challenge'), it.challenge, 'challenge'));
      (it.quiz || []).forEach(function (q, i) { qList.appendChild(addRow(it.id + ':quiz' + i, JSA.Q.fromQuiz(q), 'quiz')); });
      T.questions.forEach(function (q) { qList.appendChild(addRow('custom:' + q.id, q, 'my question')); });
    }
    srcLesson.addEventListener('change', drawQs);
    drawPicked(); drawQs();
    var hwForm = h('div', { class: 'card stack' }, h('h3', { class: 'mb-0' }, '📝 Create homework'),
      h('div', { class: 'field' }, h('label', null, 'Title'), hwTitle),
      h('div', { class: 'field' }, h('label', null, 'Instructions'), hwInstr),
      h('div', { class: 'field' }, h('label', null, 'Questions in this homework'), pickedList),
      h('details', { class: 'disclosure', open: true }, h('summary', null, '➕ Add questions from a lesson (or your question bank)'), h('div', { class: 'disc-body stack-sm' }, srcLesson, qList)),
      h('div', { class: 'field' }, h('label', null, 'Extra task (optional)'), hwTask),
      h('div', { class: 'form-grid' }, h('div', { class: 'field' }, h('label', null, 'Task answer type'), hwTaskType), h('div', { class: 'field' }, h('label', null, 'Starter code (code tasks)'), hwStarter)),
      h('div', { class: 'form-grid' }, h('div', { class: 'field' }, h('label', null, 'Students'), hwStu), h('div', { class: 'field' }, h('label', null, 'Due date'), hwDue)),
      h('div', null, h('button', {
        class: 'btn btn-primary', onClick: function () {
          var who = hwStu.read();
          if (!hwTitle.value.trim()) { JSA.ui.toast('Add a title', '', { icon: '⚠️' }); hwTitle.focus(); return; }
          if (!picked.length && !hwTask.value.trim()) { JSA.ui.toast('Add questions or a task', 'Homework needs something to do!', { icon: '⚠️' }); return; }
          if (!who.length) { JSA.ui.toast('Pick a student', '', { icon: '⚠️' }); return; }
          T.assignments.unshift({ id: U.uid('hw'), type: 'homework', title: hwTitle.value.trim(), instructions: hwInstr.value.trim(), items: picked.slice(), task: hwTask.value.trim(), taskType: hwTaskType.value, starter: hwStarter.value, students: who, due: hwDue.value || null, createdAt: Date.now() });
          st.teacherCommit();
          JSA.ui.toast('Homework set', hwTitle.value.trim(), { icon: '📬' });
          JSA.rerender();
        }
      }, U.iconEl('send', 16), 'Set homework')));

    el.appendChild(h('div', { class: 'grid grid-2', style: { alignItems: 'start' } }, lessonForm, hwForm));

    /* existing */
    var rows = T.assignments.map(function (a) {
      return h('tr', null, h('td', null, a.type === 'lesson' ? '📖' : '📝', ' ', a.title), h('td', null, a.students.map(function (id) {
        var x = JSA.game.assignmentsFor(id).filter(function (y) { return y.id === a.id; })[0];
        return h('span', { class: 'pill ' + (x && x.done ? 'green' : ''), style: { marginRight: '4px' } }, st.student(id) ? st.student(id).avatar + (x && x.done ? ' ✓' : ' …') : '?');
      })), h('td', { class: 'small' }, a.due ? U.fmtDate(U.parseDay(a.due)) : '—'), h('td', { class: 'faint small' }, U.relTime(a.createdAt)),
        h('td', null, h('button', {
          class: 'btn btn-sm btn-ghost btn-icon', title: 'Delete', html: U.icon('trash', 15), onClick: function () {
            JSA.ui.confirm('Delete this assignment?', '"' + a.title + '" will disappear from the students\' lists. Their saved answers stay.', 'Delete', true).then(function (ok) {
              if (ok) { T.assignments = T.assignments.filter(function (y) { return y.id !== a.id; }); st.teacherCommit(); JSA.rerender(); }
            });
          }
        })));
    });
    el.appendChild(h('section', { class: 'section-block mt-3' }, h('div', { class: 'section-label' }, h('h3', null, '📋 Current assignments')),
      rows.length ? h('div', { class: 'table-wrap' }, h('table', { class: 'table' }, h('thead', null, h('tr', null, h('th', null, 'Assignment'), h('th', null, 'Students'), h('th', null, 'Due'), h('th', null, 'Set'), h('th', null, ''))), h('tbody', null, rows)))
        : JSA.ui.empty('📭', 'Nothing assigned yet', '')));
  }

  /* ================= question bank ================= */
  function questionBank(el) {
    var st = S();
    var T = st.teacher();
    head(el, '🎓 Teacher mode', 'Question bank', 'Write your own coding questions. They appear in each student\'s Practice page and can be added to homework.');
    el.appendChild(tabs('questions'));
    var type = h('select', { class: 'select' }, ['mcq', 'tf', 'fill', 'predict', 'code', 'open'].map(function (t) { return h('option', { value: t }, JSA.Q.TYPE_LABEL[t][0]); }));
    var qText = h('textarea', { class: 'textarea', rows: 2, placeholder: 'The question. You can use `code` and **bold**.' });
    var code = h('textarea', { class: 'textarea mono', rows: 4, placeholder: 'Code shown with the question (optional; for Fill the blanks use ___ for each blank)' });
    var opts = h('textarea', { class: 'textarea', rows: 4, placeholder: 'One option per line. Start the correct one with *' });
    var tf = h('select', { class: 'select' }, h('option', { value: 'true' }, 'True'), h('option', { value: 'false' }, 'False'));
    var answer = h('textarea', { class: 'textarea mono', rows: 2, placeholder: '' });
    var hints = h('textarea', { class: 'textarea', rows: 2, placeholder: 'Hints, one per line (gentle first)' });
    var solution = h('textarea', { class: 'textarea', rows: 2, placeholder: 'Explanation / model answer shown after trying' });
    var solCode = h('textarea', { class: 'textarea mono', rows: 4, placeholder: '// Model solution code (Write the code questions)' });
    var stu = h('div', { class: 'row-wrap' }, st.studentIds().map(function (id) { return h('label', { class: 'check' }, h('input', { type: 'checkbox', value: id, checked: true }), st.student(id).avatar + ' ' + st.student(id).name); }));
    var fOpts = h('div', { class: 'field' }, h('label', null, 'Options'), opts);
    var fTf = h('div', { class: 'field' }, h('label', null, 'Correct answer'), tf);
    var ansLabel = h('label', null, 'Answer');
    var fAns = h('div', { class: 'field' }, ansLabel, answer);
    var fSol = h('div', { class: 'field' }, h('label', null, 'Model solution code'), solCode);
    function sync() {
      var t = type.value;
      fOpts.style.display = t === 'mcq' ? '' : 'none';
      fTf.style.display = t === 'tf' ? '' : 'none';
      fAns.style.display = t === 'fill' || t === 'predict' || t === 'code' ? '' : 'none';
      fSol.style.display = t === 'code' ? '' : 'none';
      ansLabel.textContent = t === 'fill' ? 'Accepted answers — one line per blank, alternatives separated by |' : t === 'code' ? 'Expected console output (the app runs the student\'s code and compares)' : 'Exact output';
    }
    type.addEventListener('change', sync); sync();
    var err = h('div', { class: 'small', style: { color: 'var(--red)' } });
    function build() {
      var t = type.value;
      var q = { id: U.uid('q'), type: t, q: qText.value.trim(), hints: hints.value.split('\n').map(function (x) { return x.trim(); }).filter(Boolean), solution: solution.value.trim(), createdAt: Date.now(), custom: true };
      if (!q.q) return 'Write the question.';
      if (code.value.trim()) q.code = code.value.replace(/\s+$/, '');
      if (!q.hints.length) q.hints = ['Read the question again slowly and try one small step at a time.'];
      if (t === 'mcq') {
        var lines = opts.value.split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
        if (lines.length < 2) return 'Add at least 2 options.';
        q.answer = lines.findIndex(function (l) { return l.charAt(0) === '*'; });
        if (q.answer < 0) return 'Mark the correct option with * at the start.';
        q.options = lines.map(function (l) { return l.replace(/^\*\s*/, ''); });
      } else if (t === 'tf') q.answer = tf.value === 'true';
      else if (t === 'fill') {
        if (!q.code || q.code.indexOf('___') === -1) return 'Fill the blanks needs code with ___ blanks.';
        var n = q.code.split('___').length - 1;
        q.blanks = answer.value.split('\n').filter(function (x) { return x.trim(); }).map(function (l) { return l.split('|').map(function (x) { return x.trim(); }); });
        if (q.blanks.length !== n) return 'There are ' + n + ' blanks but ' + q.blanks.length + ' answer lines.';
      } else if (t === 'predict') {
        if (!q.code) return 'Predict the output needs code.';
        if (!answer.value.trim()) return 'Give the exact output.';
        q.answer = answer.value.replace(/\s+$/, '');
      } else if (t === 'code') {
        q.starter = q.code || '';
        delete q.code;
        q.solutionCode = solCode.value;
        if (answer.value.trim()) q.check = { output: answer.value.replace(/\s+$/, '') };
      }
      if (!q.solution) q.solution = t === 'code' ? 'Compare your code with the model solution.' : 'See the correct answer above.';
      q.students = Array.prototype.slice.call(stu.querySelectorAll('input:checked')).map(function (i) { return i.value; });
      return q;
    }
    var preview = h('div');
    var form = h('div', { class: 'card stack' }, h('h3', { class: 'mb-0' }, '✏️ New question'),
      h('div', { class: 'form-grid' }, h('div', { class: 'field' }, h('label', null, 'Type'), type), h('div', { class: 'field' }, h('label', null, 'For'), stu)),
      h('div', { class: 'field' }, h('label', null, 'Question'), qText),
      h('div', { class: 'field' }, h('label', null, 'Code'), code),
      fOpts, fTf, fAns, fSol,
      h('div', { class: 'field' }, h('label', null, 'Hints'), hints),
      h('div', { class: 'field' }, h('label', null, 'Explanation'), solution),
      err,
      h('div', { class: 'btn-row' },
        h('button', { class: 'btn', onClick: function () { var q = build(); U.clear(preview); if (typeof q === 'string') { err.textContent = q; return; } err.textContent = ''; preview.appendChild(JSA.Q.render(q, { sid: null, noRecord: true, number: 'Preview' })); } }, U.iconEl('eye', 16), 'Preview'),
        h('button', {
          class: 'btn btn-primary', onClick: function () {
            var q = build();
            if (typeof q === 'string') { err.textContent = q; return; }
            if (q.type === 'code' && q.check && q.solutionCode.trim()) {
              JSA.runHeadless({ html: '', css: '', js: q.solutionCode, tests: '' }, {}).then(function (r) {
                var got = r.text;
                if (!JSA.Q.compareOutput(q.check.output, got).ok) { err.textContent = 'Heads up: your model solution prints "' + got.slice(0, 120) + '" which doesn\'t match the expected output. Fix one of them.'; return; }
                save(q);
              });
            } else save(q);
          }
        }, U.iconEl('save', 16), 'Save question')),
      preview);
    function save(q) { T.questions.unshift(q); st.teacherCommit(); JSA.ui.toast('Question saved', 'Students will see it in Practice.', { icon: '✅' }); JSA.rerender(); }

    var bank = h('div', { class: 'stack-sm' });
    T.questions.forEach(function (q) {
      var det = h('details', { class: 'disclosure' }, h('summary', null, h('span', { class: 'pill' }, qLabel(q)), h('span', { class: 'small grow' }, plainQ(q.q)),
        h('span', { class: 'tiny faint' }, (q.students || []).map(function (id) { return st.student(id) ? st.student(id).avatar : ''; }).join(' '))));
      var body = h('div', { class: 'disc-body stack-sm' });
      det.appendChild(body);
      det.addEventListener('toggle', function () {
        if (!det.open || body.firstChild) return;
        body.appendChild(JSA.Q.render(q, { sid: null, teacherView: true, noRecord: true }));
        st.studentIds().forEach(function (id) {
          var a = st.prog(id).answers['custom:' + q.id];
          body.appendChild(h('div', { class: 'small' }, st.student(id).avatar + ' ' + st.student(id).name + ': ' + (!a ? 'not tried' : a.correct === true ? '✓ correct' + (a.firstTry ? ' first time' : ' after ' + a.attempts + ' tries') : a.pending ? 'answered, waiting for review' : '✗ ' + a.wrongCount + ' wrong')));
        });
        body.appendChild(h('div', null, h('button', {
          class: 'btn btn-sm btn-danger', onClick: function () {
            JSA.ui.confirm('Delete this question?', 'It will be removed from the bank and from students\' practice.', 'Delete', true).then(function (ok) {
              if (ok) { T.questions = T.questions.filter(function (x) { return x.id !== q.id; }); st.teacherCommit(); JSA.rerender(); }
            });
          }
        }, U.iconEl('trash', 14), 'Delete')));
      });
      bank.appendChild(det);
    });
    el.appendChild(h('div', { class: 'grid grid-2', style: { alignItems: 'start' } }, form,
      h('div', null, h('h3', null, '📚 Your questions (' + T.questions.length + ')'), T.questions.length ? bank : JSA.ui.empty('✏️', 'No questions yet', 'Write one on the left. Tip: "Write the code" questions with an expected output are checked automatically.'))));
  }

  /* ================= submissions ================= */
  function submissions(el) {
    var st = S();
    var T = st.teacher();
    head(el, '🎓 Teacher mode', 'Submissions', 'Homework and written answers waiting for you. Give a verdict and a short comment — students see your feedback on their Homework page.');
    el.appendChild(tabs('submissions'));
    var pend = pendingSubmissions();
    function reviewBox(revKey, onDone) {
      var fb = h('textarea', { class: 'textarea', rows: 2, placeholder: 'Feedback for the student (two stars and a wish works well!)' });
      function save(verdict) {
        T.reviews[revKey] = { verdict: verdict, feedback: fb.value.trim(), at: Date.now() };
        if (onDone) onDone(verdict);
        st.teacherCommit();
        JSA.ui.toast('Feedback saved', '', { icon: '✅' });
        JSA.rerender();
      }
      return h('div', { class: 'stack-sm mt-2' }, fb, h('div', { class: 'btn-row' },
        h('button', { class: 'btn btn-success btn-sm', onClick: function () { save('great'); } }, '🌟 Great work'),
        h('button', { class: 'btn btn-sm', onClick: function () { save('ok'); } }, '👍 Good'),
        h('button', { class: 'btn btn-sm', onClick: function () { save('redo'); } }, '↩ Try again')));
    }
    if (!pend.length) el.appendChild(JSA.ui.empty('📭', 'Nothing to review', 'New homework submissions and written answers will appear here.'));
    pend.forEach(function (x) {
      var s = st.student(x.sid);
      if (x.aid) {
        var a = T.assignments.filter(function (y) { return y.id === x.aid; })[0];
        if (!a) return;
        var res = (x.hw.answers && x.hw.answers.results) || {};
        var card = h('div', { class: 'card stack-sm' },
          h('div', { class: 'row between' }, h('h3', { class: 'mb-0' }, s.avatar + ' ' + s.name + ' — ' + a.title), h('span', { class: 'faint small' }, 'Submitted ' + U.relTime(x.hw.submittedAt))),
          (a.items || []).length ? h('div', { class: 'stack-sm' }, a.items.map(function (ref, i) {
            var q = JSA.itemQuestion(ref);
            var r = res[ref.key];
            var ans = st.prog(x.sid).answers['hw:' + a.id + ':' + ref.key];
            return h('div', { class: 'task' }, h('span', { class: 'tcheck', style: r === true ? { background: 'var(--green)', borderColor: 'var(--green)', color: '#04170d' } : r === false ? { borderColor: 'var(--red)', color: 'var(--red)' } : null }, r === true ? '✓' : r === false ? '✗' : '–'),
              h('div', { class: 'grow small' }, (i + 1) + '. ' + (q ? qLabel(q) + ': ' + plainQ(q.q) : ref.key),
                ans && ans.answer !== undefined ? h('div', { class: 'mono tiny faint ellipsis' }, 'Answer: ' + String(typeof ans.answer === 'string' ? ans.answer : JSON.stringify(ans.answer)).slice(0, 140)) : null,
                ans ? h('div', { class: 'tiny faint' }, ans.attempts + ' attempts · ' + (ans.hintsUsed || 0) + ' hints' + (ans.revealed ? ' · viewed solution' : '')) : null));
          })) : null,
          x.hw.answers && x.hw.answers.code ? h('div', null, h('div', { class: 'tiny faint mb-1' }, 'Their code'), JSA.codeBlock(x.hw.answers.code, { label: 'JavaScript' }),
            h('button', { class: 'btn btn-sm mt-1', onClick: function () { JSA.openInPlayground({ title: s.name + ' — ' + a.title, js: x.hw.answers.code }); } }, U.iconEl('play', 14), 'Run it in Playground')) : null,
          x.hw.answers && x.hw.answers.text ? h('div', { class: 'callout blue' }, h('div', { class: 'callout-body' }, h('h4', null, 'Their note / answer'), h('p', null, x.hw.answers.text))) : null,
          reviewBox(x.sid + ':' + x.aid, function () { x.hw.status = 'reviewed'; }));
        el.appendChild(card);
      } else {
        var q = x.key.indexOf('hw:') === 0 ? JSA.itemQuestion({ key: x.key.split(':').slice(2).join(':') }) : x.key.indexOf('custom:') === 0 ? JSA.itemQuestion({ key: x.key }) : JSA.questionByKey(x.key);
        el.appendChild(h('div', { class: 'card stack-sm' },
          h('div', { class: 'row between' }, h('h3', { class: 'mb-0' }, s.avatar + ' ' + s.name + ' — written answer'), h('span', { class: 'faint small' }, U.relTime(x.ans.at))),
          q ? h('div', { class: 'small', html: md(q.q) }) : null,
          h('div', { class: 'callout blue' }, h('div', { class: 'callout-body' }, h('p', { style: { whiteSpace: 'pre-wrap' } }, String(x.ans.answer || '(empty)')))),
          q && q.solution ? h('details', { class: 'disclosure' }, h('summary', null, 'Model answer'), h('div', { class: 'disc-body prose', html: md(q.solution) })) : null,
          reviewBox(x.sid + ':' + x.key, function (v) { var a = st.prog(x.sid).answers[x.key]; a.pending = false; a.correct = v !== 'redo'; })));
      }
    });
    var reviewed = Object.keys(T.reviews).sort(function (a, b) { return T.reviews[b].at - T.reviews[a].at; }).slice(0, 15);
    if (reviewed.length) {
      el.appendChild(h('section', { class: 'section-block mt-3' }, h('div', { class: 'section-label' }, h('h3', null, '🗂️ Recently reviewed')),
        h('div', { class: 'stack-sm' }, reviewed.map(function (k) {
          var r = T.reviews[k];
          var sid = k.split(':')[0];
          var rest = k.slice(sid.length + 1);
          var a = T.assignments.filter(function (y) { return y.id === rest; })[0];
          return h('div', { class: 'task' }, h('span', { class: 'tcheck' }, r.verdict === 'great' ? '🌟' : r.verdict === 'redo' ? '↩' : '👍'),
            h('div', { class: 'grow' }, h('div', { class: 'ttitle' }, (st.student(sid) ? st.student(sid).name : sid) + ' — ' + (a ? a.title : 'written answer')), h('div', { class: 'tsub' }, r.feedback || 'No comment')), h('span', { class: 'tiny faint' }, U.relTime(r.at)));
        }))));
    }
  }

  JSA.pages.teacher = {
    render: function (el, params, query) {
      JSA.setTitle('Teacher');
      JSA.store.setViewAs(null);
      var sub = params[0] || '';
      if (sub === 'students') { var sid = params[1] || JSA.store.studentIds()[0]; JSA.setTitle('Student report'); studentReport(el, sid); }
      else if (sub === 'assign') { JSA.setTitle('Assign work'); assign(el, query || {}); }
      else if (sub === 'questions') { JSA.setTitle('Question bank'); questionBank(el); }
      else if (sub === 'submissions') { JSA.setTitle('Submissions'); submissions(el); }
      else overview(el);
    }
  };
})();
