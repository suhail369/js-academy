/* Curriculum: levels → lessons */
(function () {
  'use strict';
  var JSA = window.JSA;
  var U = JSA.util;
  var h = U.h;

  JSA.pages.curriculum = {
    render: function (el, params) {
      var S = JSA.store;
      var teacher = S.isTeacher();
      var sid = S.currentStudentId();
      var openLevel = params[0] === 'level' ? Number(params[1]) : null;
      JSA.setTitle('Curriculum');
      if (!openLevel && sid) openLevel = JSA.game.stats(sid).currentLevel;
      if (!openLevel) openLevel = 1;

      el.appendChild(h('div', { class: 'page-head' },
        h('div', { class: 'grow' },
          h('div', { class: 'eyebrow' }, '10 levels · ' + JSA.syllabus.all().length + ' lessons & projects · 6 months'),
          h('h1', null, 'The JavaScript Curriculum'),
          h('p', null, 'From "what is programming?" to building real apps and games. Each level builds on the one before it, and ends with a project that puts the new skills to work.')),
        teacher ? h('a', { class: 'btn', href: '#/guides' }, U.iconEl('book', 16), 'Teacher guides') : null));

      if (!teacher && S.settings().lockLessons) {
        el.appendChild(h('div', { class: 'callout blue mb-3' }, h('div', { class: 'callout-icon' }, '🔒'),
          h('div', { class: 'callout-body' }, h('p', null, 'Lessons unlock in order, so you always learn what you need first. Finish a lesson (including its quiz) to unlock the next one. Your teacher can also unlock lessons for you.'))));
      }

      var list = h('div', { class: 'stack' });
      el.appendChild(list);
      JSA.SYLLABUS.forEach(function (lv) {
        var done = sid ? lv.lessons.filter(function (l) { var r = S.prog(sid).lessons[l.id]; return r && r.status === 'completed'; }).length : 0;
        var pct = U.pct(done, lv.lessons.length);
        var mins = lv.lessons.reduce(function (s, l) { return s + l.minutes; }, 0);
        var card = h('section', { class: 'card level-card' + (lv.n === openLevel ? ' open' : ''), id: 'level-' + lv.n });
        var head = h('div', { class: 'lv-head', role: 'button', tabindex: '0', 'aria-expanded': lv.n === openLevel ? 'true' : 'false' },
          h('div', { class: 'lv-num', style: { '--h': lv.hue } }, lv.emoji),
          h('div', { class: 'lv-body' },
            h('div', { class: 'lv-meta' }, h('span', { style: { fontWeight: 800, color: 'var(--text-2)' } }, 'LEVEL ' + lv.n), h('span', null, '·'), h('span', null, lv.weeks), h('span', null, '·'), h('span', null, lv.lessons.length + ' items · ~' + Math.round(mins / 60) + ' h')),
            h('h3', null, lv.title),
            h('div', { class: 'small muted' }, lv.description)),
          sid ? h('div', { class: 'lv-prog' }, h('div', { class: 'row between tiny faint mb-1' }, h('span', null, done + '/' + lv.lessons.length), h('span', null, pct + '%')), JSA.ui.bar(pct, pct === 100 ? 'green' : '')) : null,
          h('span', { class: 'chev', html: U.icon('chevronDown', 22) }));
        var rows = h('div', { class: 'lv-lessons' });
        lv.lessons.forEach(function (ls, i) {
          var item = JSA.getItem(ls.id);
          var locked = sid && !teacher ? !S.isUnlocked(sid, ls.id) : false;
          var status = sid ? S.lessonStatus(sid, ls.id) : 'none';
          var rec = sid ? S.prog(sid).lessons[ls.id] : null;
          var right = [];
          if (rec && rec.quiz && rec.quiz.attempts) right.push(h('span', { class: 'pill ' + (rec.quiz.best >= 80 ? 'green' : rec.quiz.best >= 60 ? 'yellow' : 'red') }, 'Quiz ' + rec.quiz.best + '%'));
          if (ls.type === 'project') right.push(h('span', { class: 'pill orange' }, '🏗️ Project'));
          right.push(h('span', { class: 'faint tiny nowrap hide-sm' }, ls.minutes + ' min'));
          if (teacher) {
            right.push(h('span', { class: 'row', style: { gap: '4px' } }, S.studentIds().map(function (id) {
              var stt = S.lessonStatus(id, ls.id);
              return h('span', { title: S.student(id).name + ': ' + ({ none: 'not started', started: 'in progress', done: 'completed', review: 'completed, needs revision' })[stt], style: { fontSize: '.9rem', opacity: stt === 'none' ? 0.35 : 1 } }, S.student(id).avatar);
            })));
          }
          if (!item) right.push(h('span', { class: 'pill red' }, 'content missing'));
          var row = h('a', {
            class: 'lesson-row' + (locked ? ' locked' : ''), href: '#/lesson/' + ls.id,
            onClick: function (e) {
              if (locked) {
                e.preventDefault();
                JSA.ui.toast('Locked for now 🔒', 'Finish **' + JSA.syllabus.get(JSA.syllabus.prev(ls.id)).title + '** first, or ask your teacher to unlock it.', { icon: '🔒' });
              }
            }
          },
            teacher ? h('span', { class: 'status-dot', style: { borderStyle: 'dashed' } }, i + 1) : JSA.ui.statusDot(status, locked),
            h('span', { class: 'lr-num' }, JSA.syllabus.number(ls.id)),
            h('div', { class: 'grow' }, h('div', { class: 'lr-title' }, ls.title), h('div', { class: 'lr-sub' }, ls.short)),
            h('div', { class: 'row', style: { gap: '8px', flexWrap: 'wrap', justifyContent: 'flex-end' } }, right));
          rows.appendChild(row);
        });
        if (teacher) rows.appendChild(h('div', { class: 'lesson-row', style: { background: 'var(--surface-2)' } }, h('a', { href: '#/guides/' + lv.n, class: 'btn btn-sm' }, U.iconEl('book', 15), 'Teacher guide for Level ' + lv.n)));
        function toggle() { card.classList.toggle('open'); head.setAttribute('aria-expanded', card.classList.contains('open')); }
        head.addEventListener('click', toggle);
        head.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
        card.appendChild(head);
        card.appendChild(rows);
        list.appendChild(card);
      });
      if (params[0] === 'level') setTimeout(function () { var t = document.getElementById('level-' + openLevel); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60);
    }
  };
})();
