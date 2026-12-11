/* Student dashboard */
(function () {
  'use strict';
  var JSA = window.JSA;
  var U = JSA.util;
  var h = U.h;

  function heatmap(p, weeks) {
    var grid = h('div', { class: 'heatmap', 'aria-label': 'Activity over the last ' + weeks + ' weeks' });
    var start = U.addDays(U.weekStart(new Date()), -7 * (weeks - 1));
    var todayKey = U.dayKey();
    for (var i = 0; i < weeks * 7; i++) {
      var d = U.addDays(start, i);
      var k = U.dayKey(d);
      var a = p.activity[k];
      var xp = a ? a.xp : 0;
      var lvl = xp === 0 ? '' : xp < 30 ? 'l1' : xp < 90 ? 'l2' : 'l3';
      if (k > todayKey) lvl = '';
      grid.appendChild(h('i', { class: lvl + (k === todayKey ? ' today' : ''), title: U.fmtDate(d) + ': ' + xp + ' XP' }));
    }
    return grid;
  }
  JSA.heatmap = heatmap;

  function eventText(ev) {
    var meta = ev.id ? JSA.syllabus.get(ev.id) : null;
    var name = meta ? JSA.syllabus.number(ev.id) + ' ' + meta.title : '';
    switch (ev.type) {
      case 'start': return ['📖', 'Started ' + name];
      case 'complete': return ['✅', 'Completed ' + name];
      case 'project': return ['🏗️', 'Finished project: ' + (meta ? meta.title : '')];
      case 'quiz': return ['🧠', 'Quiz on ' + name + ': ' + ev.score + '%'];
      case 'test': return ['📝', (ev.label || 'Practice test') + ': ' + ev.score + '%'];
      case 'badge': var b = JSA.game.badge(ev.id); return [b ? b.emoji : '🏅', 'Earned badge: ' + (b ? b.name : ev.id)];
      case 'homework': return ['📬', 'Submitted homework'];
      case 'first-run': return ['⌨️', 'Ran code for the first time'];
      default: return ['•', ev.type];
    }
  }
  JSA.eventText = eventText;

  JSA.pages.dashboard = {
    render: function (el) {
      var S = JSA.store;
      var sid = S.activeId();
      var st = S.student(sid);
      var p = S.prog(sid);
      var stats = JSA.game.stats(sid);
      JSA.setTitle('Dashboard');

      /* ---- hero ---- */
      var nextId = stats.nextId;
      var nextMeta = nextId ? JSA.syllabus.get(nextId) : null;
      var nextRec = nextId ? p.lessons[nextId] : null;
      var rank = stats.rank, nr = stats.nextRank;
      var rankPct = nr ? U.pct(stats.xp - rank.xp, nr.xp - rank.xp) : 100;
      var hero = h('section', { class: 'hero' },
        h('div', null,
          h('div', { class: 'eyebrow' }, JSA.ui.levelChip(stats.currentLevel), JSA.ui.pathPill(st.path)),
          h('h1', null, U.greeting() + ', ', h('span', { class: 'highlight' }, st.name), ' ' + st.avatar),
          h('p', { class: 'muted mb-0' }, stats.completed === 0 ? 'Welcome to your coding adventure! Every expert programmer started with their very first line of code. Today it\'s your turn.' :
            stats.pct >= 100 ? 'You have completed the whole course. You are a real JavaScript programmer! 🎓' :
              'You\'ve completed ' + stats.completed + ' of ' + stats.total + ' lessons and projects. Keep the momentum going!'),
          nextMeta ? h('div', { class: 'hero-next' },
            h('a', { class: 'btn btn-primary btn-lg', href: '#/lesson/' + nextId }, U.iconEl('play', 18), nextRec ? 'Continue learning' : 'Start next lesson'),
            h('div', { class: 'next-card' },
              h('div', { style: { fontSize: '1.6rem' } }, nextMeta.type === 'project' ? '🏗️' : JSA.syllabus.level(nextMeta.level).emoji),
              h('div', { style: { minWidth: 0 } },
                h('div', { class: 'tiny faint' }, (nextMeta.type === 'project' ? 'Project ' : 'Lesson ') + JSA.syllabus.number(nextId) + ' · ' + nextMeta.minutes + ' min'),
                h('div', { style: { fontWeight: 700 }, class: 'ellipsis' }, nextMeta.title)))) : null),
        h('div', { class: 'xp-bar card flat', style: { padding: '18px' } },
          h('div', { class: 'row between' }, h('b', null, rank.emoji + ' ' + rank.name), h('span', { class: 'faint small' }, stats.xp + ' XP')),
          JSA.ui.bar(rankPct),
          h('div', { class: 'tiny faint' }, nr ? (nr.xp - stats.xp) + ' XP to ' + nr.emoji + ' ' + nr.name : 'Highest rank reached!')));
      el.appendChild(hero);

      /* ---- path suggestion ---- */
      var sug = JSA.game.pathSuggestion(sid);
      if (sug) {
        el.appendChild(h('div', { class: 'callout ' + (sug.to === 'challenger' ? 'purple' : 'teal') + ' mt-2' },
          h('div', { class: 'callout-icon' }, sug.to === 'challenger' ? '⚡' : '🧭'),
          h('div', { class: 'callout-body' },
            h('h4', null, sug.to === 'challenger' ? 'You might be ready for the Challenger path!' : 'The Explorer path could help right now'),
            h('p', null, sug.reason + ' Ask your teacher about switching — they can change it in Teacher mode.'))));
      }

      /* ---- stats ---- */
      var statGrid = h('div', { class: 'grid grid-4 mt-3' },
        h('div', { class: 'card stat' }, JSA.ui.ring(stats.pct, 62, 7, stats.pct + '%'), h('div', null, h('div', { class: 'stat-label' }, 'Course complete'), h('div', { class: 'small muted' }, 'Level ' + stats.currentLevel + ' of 10'))),
        h('div', { class: 'card stat' }, h('div', { class: 'stat-icon', style: { background: 'var(--green-soft)' } }, '✅'), h('div', null, h('div', { class: 'stat-value' }, stats.completed, h('span', { class: 'faint', style: { fontSize: '.9rem' } }, ' / ' + stats.total)), h('div', { class: 'stat-label' }, 'Lessons & projects done'))),
        h('div', { class: 'card stat' }, h('div', { class: 'stat-icon', style: { background: 'var(--blue-soft)' } }, '🧠'), h('div', null, h('div', { class: 'stat-value' }, stats.avgQuiz === null ? '—' : stats.avgQuiz + '%'), h('div', { class: 'stat-label' }, 'Average quiz score' + (stats.quizzesTaken ? ' (' + stats.quizzesTaken + ')' : '')))),
        h('div', { class: 'card stat' }, h('div', { class: 'stat-icon', style: { background: 'var(--orange-soft)' } }, '🔥'), h('div', null, h('div', { class: 'stat-value' }, stats.streak.current, h('span', { class: 'faint', style: { fontSize: '.9rem' } }, stats.streak.current === 1 ? ' day' : ' days')), h('div', { class: 'stat-label' }, stats.streak.activeToday ? 'Streak — done today ✓' : 'Learn today to keep it!'))));
      el.appendChild(statGrid);

      /* ---- tasks + assignments ---- */
      var tasks = JSA.game.dailyTasks(sid);
      var doneCount = tasks.filter(function (t) { return t.done; }).length;
      var taskCard = h('div', { class: 'card' },
        h('div', { class: 'card-title' }, h('h3', null, '📋 Today\'s tasks'), h('span', { class: 'spacer' }), h('span', { class: 'pill ' + (doneCount === tasks.length ? 'green' : '') }, doneCount + ' / ' + tasks.length)),
        h('div', { class: 'stack-sm' }, tasks.map(function (t) {
          return h('a', { class: 'task' + (t.done ? ' done' : ''), href: t.href }, h('span', { class: 'tcheck' }, t.done ? '✓' : ''), h('div', { class: 'grow' }, h('div', { class: 'ttitle' }, t.title), h('div', { class: 'tsub' }, t.sub)), h('span', { class: 'faint', html: U.icon('chevronRight', 16) }));
        })),
        h('p', { class: 'tiny faint mt-2 mb-0' }, st.path === 'explorer' ? 'Explorer path: small steps every day add up to big skills.' : 'Challenger path: push yourself with an extra challenge each day.'));

      var assigned = JSA.game.assignmentsFor(sid).filter(function (a) { return !a.done; });
      var assignCard = h('div', { class: 'card' },
        h('div', { class: 'card-title' }, h('h3', null, '📬 From your teacher'), h('span', { class: 'spacer' }), h('a', { href: '#/homework', class: 'small' }, 'All homework')),
        assigned.length ? h('div', { class: 'stack-sm' }, assigned.slice(0, 4).map(function (a) {
          var overdue = a.due && a.due < U.dayKey();
          return h('a', { class: 'task', href: a.type === 'lesson' ? '#/lesson/' + a.lessonId : '#/homework/' + a.id },
            h('span', { class: 'tcheck' }, a.type === 'lesson' ? '📖' : '📝'),
            h('div', { class: 'grow' }, h('div', { class: 'ttitle' }, a.title), h('div', { class: 'tsub', style: overdue ? { color: 'var(--red)' } : null }, (a.type === 'lesson' ? 'Lesson' : 'Homework') + (a.due ? ' · due ' + U.fmtDate(a.due) + (overdue ? ' (overdue)' : '') : ''))));
        })) : JSA.ui.empty('🎈', 'All caught up', 'No homework right now. Nice!'));
      el.appendChild(h('div', { class: 'grid grid-2 mt-3' }, taskCard, assignCard));

      /* ---- revision + levels ---- */
      var weak = JSA.game.weakTopics(sid).slice(0, 3);
      var revCard = h('div', { class: 'card' },
        h('div', { class: 'card-title' }, h('h3', null, '🔁 Revision for you'), h('span', { class: 'spacer' }), h('a', { href: '#/revision', class: 'small' }, 'Open revision')),
        weak.length ? h('div', { class: 'stack-sm' }, weak.map(function (w) {
          var m = JSA.syllabus.get(w.id);
          return h('a', { class: 'task', href: '#/lesson/' + w.id }, h('span', { class: 'tcheck', style: { borderColor: 'var(--orange)', color: 'var(--orange)' } }, '!'),
            h('div', { class: 'grow' }, h('div', { class: 'ttitle' }, JSA.syllabus.number(w.id) + ' ' + m.title), h('div', { class: 'tsub' }, w.reasons.join(' · '))));
        })) : JSA.ui.empty('💪', 'No weak spots yet', 'When a quiz or question trips you up, it will show here so you can practise it again.'));
      var levels = h('div', { class: 'card' },
        h('div', { class: 'card-title' }, h('h3', null, '🗺️ Your journey'), h('span', { class: 'spacer' }), h('a', { href: '#/learn', class: 'small' }, 'Curriculum')),
        h('div', { class: 'mini-levels' }, stats.perLevel.map(function (lv) {
          var L = JSA.syllabus.level(lv.n);
          return h('a', { class: 'mini-level', href: '#/learn/level/' + lv.n, style: { color: 'inherit', textDecoration: 'none' }, title: L.title },
            h('span', null, L.emoji), h('div', null, h('div', { class: 'tiny', style: { fontWeight: 700, marginBottom: '3px' } }, lv.n + '. ' + L.title), JSA.ui.bar(lv.pct, lv.pct === 100 ? 'green thin' : 'thin')), h('span', { class: 'ml-pct' }, lv.done + '/' + lv.total));
        })));
      el.appendChild(h('div', { class: 'grid grid-2 mt-3' }, revCard, levels));

      /* ---- achievements + activity ---- */
      var earned = Object.keys(p.badges).sort(function (a, b) { return p.badges[b] - p.badges[a]; }).slice(0, 4);
      var achCard = h('div', { class: 'card' },
        h('div', { class: 'card-title' }, h('h3', null, '🏅 Recent achievements'), h('span', { class: 'spacer' }), h('a', { href: '#/achievements', class: 'small' }, 'All badges')),
        earned.length ? h('div', { class: 'row-wrap' }, earned.map(function (id) {
          var b = JSA.game.badge(id);
          return b ? h('div', { class: 'badge-inline' }, h('span', { class: 'bi' }, b.emoji), h('div', null, h('div', { style: { fontWeight: 700, fontSize: '.9rem' } }, b.name), h('div', { class: 'tiny faint' }, U.relTime(p.badges[id])))) : null;
        })) : JSA.ui.empty('🏅', 'Your first badge is waiting', 'Run some code in a lesson or the playground to earn **First Code Written**.'));
      var feed = p.events.slice(0, 6);
      var actCard = h('div', { class: 'card' },
        h('div', { class: 'card-title' }, h('h3', null, '📈 Activity'), h('span', { class: 'spacer' }), h('span', { class: 'faint tiny' }, 'Last 12 weeks')),
        heatmap(p, 12),
        feed.length ? h('div', { class: 'stack-sm mt-2' }, feed.map(function (ev) {
          var t = eventText(ev);
          return h('div', { class: 'row small' }, h('span', null, t[0]), h('span', { class: 'grow ellipsis' }, t[1]), h('span', { class: 'faint tiny nowrap' }, U.relTime(ev.at)));
        })) : h('p', { class: 'faint small mt-2 mb-0' }, 'Your learning activity will appear here.'));
      el.appendChild(h('div', { class: 'grid grid-2 mt-3' }, achCard, actCard));
    }
  };
})();
