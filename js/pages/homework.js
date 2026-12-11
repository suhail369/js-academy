/* Homework: assignments list + doing/submitting a homework assignment */
(function () {
  'use strict';
  var JSA = window.JSA;
  var U = JSA.util;
  var h = U.h;
  var md = U.md;

  /* Resolve a homework item reference to a question */
  function itemQuestion(ref) {
    if (ref.key && ref.key.indexOf('custom:') === 0) {
      var id = ref.key.slice(7);
      return JSA.store.teacher().questions.filter(function (q) { return q.id === id; })[0] || null;
    }
    return ref.key ? JSA.questionByKey(ref.key) : null;
  }
  JSA.itemQuestion = itemQuestion;

  function reviewOf(sid, aid) { return JSA.store.teacher().reviews[sid + ':' + aid] || null; }
  JSA.reviewOf = reviewOf;

  function statusPill(a, hw, rev) {
    if (rev) return h('span', { class: 'pill ' + (rev.verdict === 'redo' ? 'orange' : 'green') }, rev.verdict === 'redo' ? '↩ Try again' : '✓ Reviewed');
    if (hw && hw.status === 'submitted') return h('span', { class: 'pill blue' }, 'Submitted');
    if (a.due && a.due < U.dayKey()) return h('span', { class: 'pill red' }, 'Overdue');
    return h('span', { class: 'pill yellow' }, 'To do');
  }

  function doHomework(el, sid, a) {
    var S = JSA.store;
    var teacher = S.isTeacher();
    var hw = S.prog(sid).homework[a.id] || {};
    var rev = reviewOf(sid, a.id);
    JSA.setTitle('Homework: ' + a.title);
    el.appendChild(h('div', { class: 'page-head' },
      h('div', { class: 'grow' },
        h('div', { class: 'eyebrow' }, '📝 Homework', a.due ? ' · due ' + U.fmtDate(a.due) : ''),
        h('h1', null, a.title),
        a.instructions ? h('div', { class: 'prose', html: md(a.instructions) }) : null),
      h('div', { class: 'row' }, statusPill(a, hw, rev), h('a', { class: 'btn btn-ghost', href: '#/homework' }, U.iconEl('chevronLeft', 16), 'All homework'))));

    if (rev) {
      el.appendChild(h('div', { class: 'callout ' + (rev.verdict === 'redo' ? 'orange' : 'green') + ' mb-3' }, h('div', { class: 'callout-icon' }, rev.verdict === 'redo' ? '↩️' : '🌟'),
        h('div', { class: 'callout-body' }, h('h4', null, 'Feedback from your teacher' + (rev.verdict === 'great' ? ' — great work!' : rev.verdict === 'redo' ? ' — please have another go' : '')),
          rev.feedback ? h('div', { html: md(rev.feedback) }) : null, h('div', { class: 'tiny faint mt-1' }, U.relTime(rev.at)))));
    }

    var items = (a.items || []).map(function (ref) { return { ref: ref, q: itemQuestion(ref) }; }).filter(function (x) { return x.q; });
    if (items.length) {
      var list = h('div', { class: 'stack' });
      items.forEach(function (x, i) {
        var lessonId = x.q._lesson || null;
        list.appendChild(JSA.Q.render(x.q, { key: 'hw:' + a.id + ':' + x.ref.key, lessonId: lessonId, sid: teacher ? null : sid, teacherView: teacher, isHomework: true, number: 'H' + (i + 1) }));
      });
      el.appendChild(h('section', { class: 'section-block' }, h('div', { class: 'section-label' }, h('h3', null, 'Questions')), list));
    }

    var codeEd = null, textArea = null;
    if (a.task) {
      var taskCard = h('div', { class: 'card stack' }, h('div', { class: 'prose', html: md(a.task) }));
      if (a.taskType !== 'text') {
        var edHost = h('div');
        var outHost = h('div');
        taskCard.appendChild(h('div', { class: 'small faint' }, 'Write your code here. Press Run to test it.'));
        taskCard.appendChild(edHost);
        var runner = new JSA.ui.Runner(edHost, { js: (hw.answers && hw.answers.code) || a.starter || '// Your code here\n', editable: !teacher, openInPlayground: true, label: a.title, preview: 'auto' });
        codeEd = runner.editor;
        taskCard.appendChild(outHost);
      }
      textArea = h('textarea', { class: 'textarea', rows: 4, placeholder: a.taskType === 'text' ? 'Write your answer here…' : 'Anything you want to tell your teacher? (optional)', disabled: teacher }, (hw.answers && hw.answers.text) || '');
      taskCard.appendChild(textArea);
      el.appendChild(h('section', { class: 'section-block' }, h('div', { class: 'section-label' }, h('h3', null, items.length ? 'Your task' : 'Task')), taskCard));
    }

    if (!teacher) {
      var submit = h('button', { class: 'btn btn-success btn-lg' }, U.iconEl('send', 18), hw.status ? 'Submit again' : 'Submit homework');
      submit.addEventListener('click', function () {
        var p = S.prog(sid);
        var results = {};
        var answered = 0;
        items.forEach(function (x) {
          var r = p.answers['hw:' + a.id + ':' + x.ref.key];
          results[x.ref.key] = r ? r.correct : undefined;
          if (r && r.attempts) answered++;
        });
        var text = textArea ? textArea.value.trim() : '';
        var code = codeEd ? codeEd.getValue() : '';
        function go() {
          S.submitHomework(sid, a.id, { text: text, code: code, results: results });
          JSA.ui.toast('Homework submitted!', 'Your teacher can now see it.', { icon: '📬' });
          JSA.rerender();
        }
        if (answered < items.length || (a.taskType === 'text' && !text)) {
          JSA.ui.confirm('Submit now?', 'You haven\'t answered everything yet (' + answered + ' of ' + items.length + ' questions tried). Submit anyway?', 'Submit').then(function (ok) { if (ok) go(); });
        } else go();
      });
      el.appendChild(h('div', { class: 'card center card-pad-lg' },
        h('p', { class: 'muted' }, hw.status ? 'Submitted ' + U.relTime(hw.submittedAt) + '. You can improve your answers and submit again.' : 'When you\'ve done your best, submit it so your teacher can check it.'),
        submit));
    }
  }

  JSA.pages.homework = {
    render: function (el, params) {
      var S = JSA.store;
      var sid = S.currentStudentId();
      if (!sid) { el.appendChild(JSA.ui.empty('👀', 'Pick a student', 'Choose a student from the profile menu.')); return; }
      var all = JSA.game.assignmentsFor(sid);
      if (params[0]) {
        var a = all.filter(function (x) { return x.id === params[0]; })[0];
        if (!a) { el.appendChild(JSA.ui.empty('🔍', 'Homework not found', 'It may have been removed by your teacher.', h('a', { class: 'btn', href: '#/homework' }, 'All homework'))); return; }
        doHomework(el, sid, a);
        return;
      }
      JSA.setTitle('Homework');
      el.appendChild(h('div', { class: 'page-head' }, h('div', { class: 'grow' }, h('div', { class: 'eyebrow' }, 'From your teacher'), h('h1', null, 'Homework & assignments'),
        h('p', null, 'Lessons and tasks your teacher has set for you. Do them before the due date and submit — you earn XP for each one.'))));
      if (!all.length) { el.appendChild(JSA.ui.empty('🎈', 'No homework', 'Your teacher hasn\'t set anything yet. Why not practise in the Playground?', h('a', { class: 'btn btn-primary', href: '#/playground' }, 'Open Playground'))); return; }
      var p = S.prog(sid);
      function row(a) {
        var hw = p.homework[a.id];
        var rev = reviewOf(sid, a.id);
        var isLesson = a.type === 'lesson';
        return h('a', { class: 'task', href: isLesson ? '#/lesson/' + a.lessonId : '#/homework/' + a.id },
          h('span', { class: 'tcheck', style: a.done ? { background: 'var(--green)', borderColor: 'var(--green)', color: '#04170d' } : null }, a.done ? '✓' : isLesson ? '📖' : '📝'),
          h('div', { class: 'grow' }, h('div', { class: 'ttitle' }, a.title), h('div', { class: 'tsub' }, (isLesson ? 'Lesson' : 'Homework') + (a.due ? ' · due ' + U.fmtDate(a.due) : '') + ' · set ' + U.relTime(a.createdAt))),
          isLesson ? h('span', { class: 'pill ' + (a.done ? 'green' : 'yellow') }, a.done ? '✓ Done' : 'To do') : statusPill(a, hw, rev));
      }
      var todo = all.filter(function (a) { return !a.done || (JSA.reviewOf(sid, a.id) || {}).verdict === 'redo'; });
      var done = all.filter(function (a) { return todo.indexOf(a) === -1; });
      el.appendChild(h('section', { class: 'section-block' }, h('div', { class: 'section-label' }, h('h3', null, '📌 To do (' + todo.length + ')')),
        todo.length ? h('div', { class: 'stack-sm' }, todo.map(row)) : JSA.ui.empty('✅', 'All done!', 'Everything is finished. Nice work!')));
      if (done.length) el.appendChild(h('section', { class: 'section-block' }, h('div', { class: 'section-label' }, h('h3', null, '✅ Finished (' + done.length + ')')), h('div', { class: 'stack-sm' }, done.map(row))));
    }
  };
})();
