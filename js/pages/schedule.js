/* 6-month timetable + teacher level guides */
(function () {
  'use strict';
  var JSA = window.JSA;
  var U = JSA.util;
  var h = U.h;
  var md = U.md;

  function lessonChip(id) {
    var m = JSA.syllabus.get(id);
    if (!m) return h('span', { class: 'lesson-link-chip' }, id);
    return h('a', { class: 'lesson-link-chip', href: '#/lesson/' + id, title: m.title }, (m.type === 'project' ? '🏗️ ' : '') + JSA.syllabus.number(id) + ' ' + m.title);
  }
  function list(items) { return h('ul', { class: 'prose', style: { margin: '4px 0 0', paddingLeft: '1.2em' } }, (items || []).map(function (x) { return h('li', { html: md(x) }); })); }

  function currentWeek() {
    var start = JSA.store.settings().courseStart;
    if (!start) return 1;
    var d = U.daysBetween(U.parseDay(start), new Date());
    return Math.max(1, Math.min(26, Math.floor(d / 7) + 1));
  }

  function weekCard(w, isCurrent, doneMap) {
    var S = JSA.store;
    var done = !!doneMap[w.week];
    var body = h('div', { class: 'disc-body stack' });
    var det = h('details', { class: 'card week-card disclosure' + (isCurrent ? ' current' : ''), style: { padding: 0 } });
    var cb = h('input', { type: 'checkbox', checked: done, title: 'Mark week as taught' });
    cb.addEventListener('click', function (e) { e.stopPropagation(); });
    cb.addEventListener('change', function () { S.teacher().weeksDone[w.week] = cb.checked; S.teacherCommit(); });
    det.appendChild(h('summary', { style: { padding: '14px 18px' } },
      h('span', { class: 'wk-num' }, 'WEEK ' + w.week),
      h('span', { style: { fontWeight: 800 } }, w.title),
      isCurrent ? h('span', { class: 'pill yellow' }, 'This week') : null,
      h('span', { class: 'spacer', style: { flex: 1 } }),
      h('span', { class: 'row-wrap hide-sm' }, (w.levels || []).map(function (n) { return JSA.ui.levelChip(n); })),
      S.isTeacher() ? h('label', { class: 'check small', onClick: function (e) { e.stopPropagation(); } }, cb, 'Taught') : null));
    det.appendChild(body);
    det.addEventListener('toggle', function () {
      if (!det.open || body.firstChild) return;
      if (w.goals) body.appendChild(h('div', null, h('h4', null, '🎯 Goals for the week'), list(w.goals)));
      var sess = h('div', { class: 'grid grid-3' });
      (w.sessions || []).forEach(function (s) {
        sess.appendChild(h('div', { class: 'session stack-sm' },
          h('div', { class: 'row between' }, h('h4', { class: 'mb-0' }, 'Session ' + s.n + (s.title ? ': ' + s.title : '')), s.minutes ? h('span', { class: 'pill' }, s.minutes + ' min') : null),
          h('div', { class: 'row-wrap' }, (s.teach || []).map(lessonChip)),
          s.plan ? h('div', { class: 'small' }, h('b', null, 'Plan: '), h('span', { html: md(s.plan) })) : null,
          s.demo && s.demo.length ? h('div', { class: 'small' }, h('b', null, 'Demos:'), list(s.demo)) : null,
          s.exercises ? h('div', { class: 'small' },
            h('div', null, h('span', { class: 'pill teal' }, '🧭 Explorer'), ' ', h('span', { html: md(s.exercises.explorer || '') })),
            h('div', { class: 'mt-1' }, h('span', { class: 'pill purple' }, '⚡ Challenger'), ' ', h('span', { html: md(s.exercises.challenger || '') }))) : null));
      });
      body.appendChild(sess);
      var extra = h('div', { class: 'grid grid-3' });
      if (w.revision) extra.appendChild(h('div', { class: 'callout blue' }, h('div', { class: 'callout-body' }, h('h4', null, '🔁 ' + (w.revision.title || 'Revision session')), list(w.revision.activities))));
      if (w.homework) extra.appendChild(h('div', { class: 'callout orange' }, h('div', { class: 'callout-body' }, h('h4', null, '📝 Homework'),
        h('p', { class: 'small' }, h('b', null, '🧭 '), h('span', { html: md(w.homework.explorer || '') })), h('p', { class: 'small' }, h('b', null, '⚡ '), h('span', { html: md(w.homework.challenger || '') })))));
      if (w.evaluate) extra.appendChild(h('div', { class: 'callout green' }, h('div', { class: 'callout-body' }, h('h4', null, '📏 How to evaluate'), h('p', { class: 'small', html: md(w.evaluate) }))));
      body.appendChild(extra);
      if (w.milestone) body.appendChild(h('div', { class: 'callout yellow' }, h('div', { class: 'callout-icon' }, '🏁'), h('div', { class: 'callout-body' }, h('p', { html: md(w.milestone) }))));
    });
    if (isCurrent) det.open = true;
    return det;
  }

  JSA.pages.schedule = {
    render: function (el) {
      var S = JSA.store;
      var SC = JSA.SCHEDULE;
      JSA.setTitle('6-month timetable');
      if (!SC) { el.appendChild(JSA.ui.empty('📅', 'Timetable not loaded', 'The file js/data/schedule.js is missing.')); return; }
      var cw = currentWeek();
      var doneMap = S.teacher().weeksDone || {};
      var doneCount = Object.keys(doneMap).filter(function (k) { return doneMap[k]; }).length;
      el.appendChild(h('div', { class: 'page-head' }, h('div', { class: 'grow' },
        h('div', { class: 'eyebrow' }, '26 weeks · ' + SC.overview.sessionsPerWeek + ' sessions a week · ' + SC.overview.minutesPerSession + ' min'),
        h('h1', null, 'The 6-month teaching timetable'),
        h('p', null, 'What to teach each session, demos to show, exercises for each path, weekly revision, homework and how to evaluate. Course start: ' + U.fmtDate(U.parseDay(S.settings().courseStart)) + ' (change it in Settings).')),
        h('div', { class: 'stack-sm', style: { minWidth: '170px' } }, h('div', { class: 'small faint' }, doneCount + ' of 26 weeks taught'), JSA.ui.bar(U.pct(doneCount, 26)),
          h('button', { class: 'btn btn-sm', onClick: function () { window.print(); } }, U.iconEl('print', 15), 'Print'))));
      el.appendChild(h('div', { class: 'callout blue mb-3' }, h('div', { class: 'callout-icon' }, '🧑‍🏫'), h('div', { class: 'callout-body' },
        h('h4', null, 'How to use this timetable'), h('p', { class: 'small', html: md(SC.overview.revision) }), list(SC.overview.notes))));
      (SC.months || []).forEach(function (m) {
        var weeks = SC.weeks.filter(function (w) { return w.month === m.n; });
        el.appendChild(h('section', { class: 'section-block' },
          h('div', { class: 'section-label' }, h('span', { class: 'n' }, m.n), h('h3', null, 'Month ' + m.n + ': ' + m.title)),
          m.focus ? h('p', { class: 'muted small', html: md(m.focus) }) : null,
          h('div', { class: 'stack-sm' }, weeks.map(function (w) { return weekCard(w, w.week === cw, doneMap); }))));
      });
    }
  };

  /* ---------- level guides ---------- */
  function guideView(el, n) {
    var lv = JSA.syllabus.level(n);
    var g = JSA.getGuide(n);
    JSA.setTitle('Teacher guide · Level ' + n);
    el.appendChild(h('div', { class: 'page-head' }, h('div', { class: 'grow' },
      h('div', { class: 'eyebrow' }, JSA.ui.levelChip(n), ' ', lv.weeks), h('h1', null, lv.emoji + ' ' + lv.title), h('p', null, lv.description)),
      h('div', { class: 'row' },
        n > 1 ? h('a', { class: 'btn btn-ghost btn-icon', href: '#/guides/' + (n - 1), html: U.icon('chevronLeft') }) : null,
        n < 10 ? h('a', { class: 'btn btn-ghost btn-icon', href: '#/guides/' + (n + 1), html: U.icon('chevronRight') }) : null,
        h('a', { class: 'btn', href: '#/guides' }, 'All guides'))));
    if (!g) { el.appendChild(JSA.ui.empty('📘', 'Guide not loaded', 'content/levels/level-' + n + '.js is missing.')); return; }
    function card(title, kids, cls) { return h('div', { class: 'card ' + (cls || '') }, h('h3', null, title), kids); }
    el.appendChild(h('div', { class: 'grid grid-2' },
      card('📖 Overview', h('div', { class: 'prose', html: md(g.overview) })),
      card('💡 Why it matters', h('div', { class: 'prose', html: md(g.whyItMatters) }))));
    el.appendChild(h('div', { class: 'grid grid-2 mt-3' },
      card('🎯 Goals', h('ul', { class: 'objective-list' }, g.goals.map(function (x) { return h('li', { html: md(x) }); }))),
      card('🧱 Before starting', list(g.prerequisites))));
    el.appendChild(h('section', { class: 'section-block mt-3' }, h('div', { class: 'section-label' }, h('h3', null, '🗣️ Key vocabulary')),
      h('div', { class: 'terms' }, g.keyVocabulary.map(function (k) { return h('div', { class: 'term' }, h('b', null, k.term), h('span', { html: md(k.meaning) })); }))));
    el.appendChild(h('section', { class: 'section-block' }, h('div', { class: 'section-label' }, h('h3', null, '🚫 Common misconceptions')),
      h('div', { class: 'stack-sm' }, g.misconceptions.map(function (m) {
        return h('div', { class: 'card flat' }, h('div', null, h('span', { class: 'pill red' }, 'Myth'), ' ', h('span', { html: U.inlineMd(m.myth) })), h('div', { class: 'mt-1' }, h('span', { class: 'pill green' }, 'Truth'), ' ', h('span', { html: md(m.truth) })));
      }))));
    el.appendChild(h('div', { class: 'grid grid-2' },
      h('div', { class: 'callout teal' }, h('div', { class: 'callout-body' }, h('h4', null, '🧭 Explorer pacing'), h('p', { html: md(g.pacing.explorer) }))),
      h('div', { class: 'callout purple' }, h('div', { class: 'callout-body' }, h('h4', null, '⚡ Challenger pacing'), h('p', { html: md(g.pacing.challenger) })))));
    el.appendChild(h('section', { class: 'section-block mt-3' }, h('div', { class: 'section-label' }, h('h3', null, '✂️ Unplugged activities (no screens)')),
      h('div', { class: 'grid grid-2' }, g.unplugged.map(function (u) { return card(u.title, h('div', { class: 'prose', html: md(u.text) }), 'flat'); }))));
    el.appendChild(h('div', { class: 'grid grid-3' },
      card('📏 Assessment', h('div', { class: 'prose small', html: md(g.assessment) })),
      card('🔁 Revision plan', h('div', { class: 'prose small', html: md(g.revisionPlan) })),
      card('📝 Homework ideas', list(g.homeworkIdeas))));
    el.appendChild(h('section', { class: 'section-block mt-3' }, h('div', { class: 'section-label' }, h('h3', null, '📚 Lessons in this level')),
      h('div', { class: 'row-wrap' }, lv.lessons.map(function (l) { return lessonChip(l.id); }))));
  }

  JSA.pages.guides = {
    render: function (el, params) {
      if (params[0]) { guideView(el, Number(params[0])); return; }
      JSA.setTitle('Teacher guides');
      el.appendChild(h('div', { class: 'page-head' }, h('div', { class: 'grow' }, h('div', { class: 'eyebrow' }, '🎓 Teacher'), h('h1', null, 'Teacher guides'),
        h('p', null, 'One guide per level: goals, vocabulary, misconceptions, pacing for each path, unplugged activities, assessment and homework ideas. Every lesson also has its own teaching script — open any lesson in Teacher mode and use the Teacher tab.'))));
      el.appendChild(h('div', { class: 'grid grid-auto' }, JSA.SYLLABUS.map(function (lv) {
        var g = JSA.getGuide(lv.n);
        return h('a', { class: 'card hoverable stack-sm', href: '#/guides/' + lv.n, style: { color: 'inherit', textDecoration: 'none' } },
          h('div', { class: 'row between' }, h('span', { style: { fontSize: '1.8rem' } }, lv.emoji), JSA.ui.levelChip(lv.n)),
          h('h3', { class: 'mb-0' }, lv.title), h('p', { class: 'small muted mb-0' }, lv.weeks + ' · ' + lv.lessons.length + ' lessons & projects'),
          g ? null : h('span', { class: 'pill red' }, 'guide missing'));
      })));
    }
  };
})();
