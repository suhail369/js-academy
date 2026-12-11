/* Projects list + achievements page */
(function () {
  'use strict';
  var JSA = window.JSA;
  var U = JSA.util;
  var h = U.h;

  function projectCard(id, sid, featured) {
    var S = JSA.store;
    var meta = JSA.syllabus.get(id);
    var it = JSA.getItem(id);
    var status = sid ? S.lessonStatus(sid, id) : 'none';
    var pr = sid ? S.projectRec(sid, id) : null;
    var locked = sid && !S.isTeacher() ? !S.isUnlocked(sid, id) : false;
    var pill = status === 'done' || status === 'review' ? h('span', { class: 'pill green' }, '✓ Built') : pr && pr.code ? h('span', { class: 'pill yellow' }, 'In progress') : locked ? h('span', { class: 'pill' }, '🔒 Locked') : h('span', { class: 'pill' }, 'Not started');
    return h('a', { class: 'card hoverable stack-sm', href: '#/lesson/' + id, style: { color: 'inherit', textDecoration: 'none', opacity: locked ? 0.65 : 1, borderColor: featured ? 'var(--accent-strong)' : null } },
      h('div', { class: 'row between' }, h('span', { style: { fontSize: '2rem' } }, (it && it.emoji) || '🏗️'), pill),
      h('div', { class: 'row-wrap' }, JSA.ui.levelChip(meta.level), it && it.difficulty ? h('span', { class: 'pill orange' }, it.difficulty) : null, featured ? h('span', { class: 'pill yellow' }, '⭐ Final project') : null),
      h('h3', { class: 'mb-0' }, meta.title),
      h('p', { class: 'small muted mb-0 grow' }, meta.short),
      h('div', { class: 'tiny faint' }, '⏱ ~' + meta.minutes + ' min' + (it && it.concepts ? ' · ' + it.concepts.slice(0, 3).join(', ') : '')));
  }

  JSA.pages.projects = {
    render: function (el) {
      var S = JSA.store;
      var sid = S.currentStudentId();
      JSA.setTitle('Projects');
      el.appendChild(h('div', { class: 'page-head' }, h('div', { class: 'grow' }, h('div', { class: 'eyebrow' }, 'Build real things'), h('h1', null, 'Projects'),
        h('p', null, 'Every level ends with a project that uses everything you just learned. Level 10 is all projects — real apps and games you can show your friends. Each one has a mission, steps, starter code, hints, a full solution and extension challenges.'))));
      var finals = JSA.FINAL_PROJECTS || [];
      el.appendChild(h('section', { class: 'section-block' }, h('div', { class: 'section-label' }, h('h3', null, '⭐ Final projects')),
        h('p', { class: 'muted small' }, 'The big ones: calculator, quiz game, to-do list, number guessing, rock-paper-scissors, student marks calculator, portfolio and a browser game.'),
        h('div', { class: 'grid grid-auto' }, finals.map(function (id) { return projectCard(id, sid, true); }))));
      var levelProjects = JSA.syllabus.all().filter(function (x) { return x.type === 'project' && finals.indexOf(x.id) === -1; });
      el.appendChild(h('section', { class: 'section-block' }, h('div', { class: 'section-label' }, h('h3', null, '🏗️ All projects')),
        h('div', { class: 'grid grid-auto' }, levelProjects.map(function (x) { return projectCard(x.id, sid, false); }))));
    }
  };

  function certificate(st, lv) {
    JSA.ui.modal({
      title: 'Certificate',
      wide: true,
      content: h('div', { class: 'card center card-pad-lg', style: { border: '3px double var(--accent-strong)', background: 'var(--surface-2)' } },
        h('div', { class: 'tiny faint', style: { letterSpacing: '.2em' } }, 'JS ACADEMY'),
        h('div', { style: { fontSize: '3rem', margin: '10px 0' } }, lv.badgeEmoji || lv.emoji),
        h('h2', null, 'Certificate of Achievement'),
        h('p', { class: 'muted' }, 'This certifies that'),
        h('h1', { class: 'highlight', style: { margin: '6px 0' } }, st.name + ' ' + st.avatar),
        h('p', { class: 'muted' }, 'has completed'),
        h('h3', null, 'Level ' + lv.n + ': ' + lv.title),
        h('p', { class: 'small faint mt-2 mb-0' }, U.fmtDate(new Date()))),
      actions: [{ label: 'Print', class: 'btn', onClick: function () { window.print(); return false; } }, { label: 'Close', class: 'btn-primary' }]
    });
  }

  JSA.pages.achievements = {
    render: function (el) {
      var S = JSA.store;
      var sid = S.currentStudentId();
      if (!sid) { el.appendChild(JSA.ui.empty('👀', 'Pick a student', 'Choose a student from the profile menu.')); return; }
      var st = S.student(sid);
      var p = S.prog(sid);
      var stats = JSA.game.stats(sid);
      JSA.setTitle('Achievements');
      el.appendChild(h('div', { class: 'page-head' }, h('div', { class: 'grow' }, h('div', { class: 'eyebrow' }, st.avatar + ' ' + st.name), h('h1', null, 'Achievements'),
        h('p', null, 'XP, ranks, badges and level awards. Every bit of practice counts!'))));

      /* stats */
      el.appendChild(h('div', { class: 'grid grid-4' },
        h('div', { class: 'card stat' }, h('div', { class: 'stat-icon', style: { background: 'var(--accent-soft)' } }, '⭐'), h('div', null, h('div', { class: 'stat-value' }, stats.xp), h('div', { class: 'stat-label' }, 'Total XP'))),
        h('div', { class: 'card stat' }, h('div', { class: 'stat-icon', style: { background: 'var(--orange-soft)' } }, '🔥'), h('div', null, h('div', { class: 'stat-value' }, stats.streak.best), h('div', { class: 'stat-label' }, 'Best streak (days)'))),
        h('div', { class: 'card stat' }, h('div', { class: 'stat-icon', style: { background: 'var(--blue-soft)' } }, '⌨️'), h('div', null, h('div', { class: 'stat-value' }, p.counters.runs), h('div', { class: 'stat-label' }, 'Times code was run'))),
        h('div', { class: 'card stat' }, h('div', { class: 'stat-icon', style: { background: 'var(--green-soft)' } }, '🏔️'), h('div', null, h('div', { class: 'stat-value' }, p.counters.challenges), h('div', { class: 'stat-label' }, 'Challenges solved')))));

      /* ranks */
      el.appendChild(h('section', { class: 'section-block mt-3' }, h('div', { class: 'section-label' }, h('h3', null, '🎖️ Ranks'), h('span', { class: 'faint small', style: { marginLeft: 'auto' } }, stats.nextRank ? (stats.nextRank.xp - stats.xp) + ' XP to the next rank' : 'Top rank!')),
        h('div', { class: 'rank-strip' }, JSA.game.RANKS.map(function (r) {
          return h('div', { class: 'rank' + (stats.xp >= r.xp ? ' reached' : '') + (r === stats.rank ? ' current' : '') }, h('div', { class: 'rem' }, r.emoji), h('div', { class: 'rname' }, r.name), h('div', { class: 'rxp' }, r.xp + ' XP'));
        }))));

      /* level awards */
      var awards = h('div', { class: 'grid grid-auto-sm' });
      stats.perLevel.forEach(function (lv) {
        var L = JSA.syllabus.level(lv.n);
        var done = lv.pct === 100;
        var t = h('button', { class: 'badge-tile' + (done ? '' : ' locked'), style: { font: 'inherit', color: 'inherit', cursor: done ? 'pointer' : 'default' }, disabled: !done, title: done ? 'View certificate' : 'Finish this level to earn the award' },
          h('div', { class: 'bicon' }, L.emoji), h('h4', null, 'Level ' + lv.n), h('p', null, L.title), h('div', { class: 'bdate', style: done ? null : { color: 'var(--text-3)' } }, done ? '🎓 Certificate' : lv.done + ' / ' + lv.total));
        if (done) t.addEventListener('click', function () { certificate(st, L); });
        awards.appendChild(t);
      });
      el.appendChild(h('section', { class: 'section-block' }, h('div', { class: 'section-label' }, h('h3', null, '🏆 Level awards')), awards));

      /* badges */
      var earned = Object.keys(p.badges).length;
      el.appendChild(h('section', { class: 'section-block' }, h('div', { class: 'section-label' }, h('h3', null, '🏅 Badges'), h('span', { class: 'pill', style: { marginLeft: 'auto' } }, earned + ' / ' + JSA.game.BADGES.length)),
        h('div', { class: 'grid grid-auto-sm' }, JSA.game.BADGES.map(function (b) {
          var at = p.badges[b.id];
          return h('div', { class: 'badge-tile' + (at ? '' : ' locked') }, h('div', { class: 'bicon' }, b.emoji), h('h4', null, b.name), h('p', null, b.desc), at ? h('div', { class: 'bdate' }, '✓ ' + U.fmtDate(at)) : null);
        }))));

      /* activity */
      el.appendChild(h('section', { class: 'section-block' }, h('div', { class: 'section-label' }, h('h3', null, '📈 Activity — last 26 weeks')),
        h('div', { class: 'card' }, JSA.heatmap(p, 26), h('div', { class: 'row small faint mt-1' }, 'Less', h('span', { class: 'heatmap', style: { gridTemplateRows: '13px' } }, h('i'), h('i', { class: 'l1' }), h('i', { class: 'l2' }), h('i', { class: 'l3' })), 'More'))));
    }
  };
})();
