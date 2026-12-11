/* Revision: recommendations, weak topics, retry wrong answers, flashcards
   (Leitner boxes), weekly revision quiz, previous-lesson recap */
(function () {
  'use strict';
  var JSA = window.JSA;
  var U = JSA.util;
  var h = U.h;
  var md = U.md;

  /* Find a question object from its answer key */
  function questionByKey(key) {
    var i = key.indexOf(':');
    if (i < 0) return null;
    var id = key.slice(0, i), rest = key.slice(i + 1);
    var it = JSA.getItem(id);
    if (!it) return null;
    var m = /^quiz(\d+)$/.exec(rest);
    if (m && it.quiz && it.quiz[Number(m[1])]) return JSA.Q.fromQuiz(Object.assign({ _key: key, _lesson: id }, it.quiz[Number(m[1])]));
    if (it.challenge && (it.challenge.id || 'challenge') === rest) return Object.assign({ _key: key, _lesson: id, _challenge: true }, it.challenge);
    var q = (it.practice || []).filter(function (x) { return x.id === rest; })[0];
    return q ? Object.assign({ _key: key, _lesson: id }, q) : null;
  }
  JSA.questionByKey = questionByKey;

  function wrongKeys(sid) {
    var p = JSA.store.prog(sid);
    return Object.keys(p.answers).filter(function (k) { var a = p.answers[k]; return a.correct === false && JSA.syllabus.get(k.split(':')[0]); })
      .sort(function (a, b) { return (p.answers[b].at || 0) - (p.answers[a].at || 0); });
  }

  /* ---------- flashcard session ---------- */
  function flashSession(el, sid) {
    var S = JSA.store;
    var cards = JSA.game.dueCards(sid).slice(0, 20);
    U.clear(el);
    el.appendChild(h('div', { class: 'page-head' }, h('div', { class: 'grow' }, h('div', { class: 'eyebrow' }, '🃏 Flashcards'), h('h1', null, 'Flashcard review'),
      h('p', null, 'Read the front, say your answer out loud, then flip. Be honest! Cards you know come back less often; cards you don\'t come back tomorrow.')),
      h('a', { class: 'btn btn-ghost', href: '#/revision' }, U.iconEl('chevronLeft', 16), 'Revision')));
    if (!cards.length) {
      el.appendChild(JSA.ui.empty('🎉', 'No cards due', 'You\'ve reviewed everything that is due today. Come back tomorrow — or finish a new lesson to add more cards.', h('a', { class: 'btn btn-primary', href: '#/revision' }, 'Back to revision')));
      return;
    }
    var i = 0, knew = 0;
    var stage = h('div', { class: 'flashcard-stage' });
    el.appendChild(stage);
    function show() {
      U.clear(stage);
      if (i >= cards.length) {
        stage.appendChild(h('div', { class: 'card center card-pad-lg' }, h('div', { style: { fontSize: '2.6rem' } }, '🃏'), h('h2', null, 'Session complete!'),
          h('p', { class: 'muted' }, 'You knew ' + knew + ' of ' + cards.length + ' cards. ' + (knew === cards.length ? 'Perfect memory!' : 'The others will come back soon so you can practise them.')),
          h('div', { class: 'btn-row', style: { justifyContent: 'center' } }, h('a', { class: 'btn btn-primary', href: '#/revision' }, 'Back to revision'), h('a', { class: 'btn', href: '#/' }, 'Dashboard'))));
        return;
      }
      var c = cards[i];
      var rec = S.prog(sid).flashcards[c.key];
      var meta = JSA.syllabus.get(c.lesson);
      var flipped = false;
      var card = h('div', { class: 'flashcard', tabindex: '0', role: 'button', 'aria-label': 'Flashcard. Press to flip.' },
        h('div', { class: 'face front' }, h('div', { class: 'fmeta' }, JSA.syllabus.number(c.lesson) + ' ' + meta.title), h('div', { class: 'ftext', html: md(c.front) }), h('div', { class: 'tiny faint mt-2' }, 'Tap or press Space to flip')),
        h('div', { class: 'face back' }, h('div', { class: 'fmeta' }, 'Answer'), h('div', { class: 'back-text', html: md(c.back) }), h('div', { class: 'tiny faint mt-2' }, 'Did you know it?')));
      var btns = h('div', { class: 'btn-row hidden', style: { justifyContent: 'center' } },
        h('button', { class: 'btn btn-lg', onClick: function () { answer(false); } }, '😕 Not yet'),
        h('button', { class: 'btn btn-success btn-lg', onClick: function () { answer(true); } }, '😄 I knew it'));
      function flip() { flipped = !flipped; card.classList.toggle('flipped', flipped); if (flipped) btns.classList.remove('hidden'); }
      function answer(k) { if (k) knew++; S.reviewCard(sid, c.key, k); i++; show(); }
      card.addEventListener('click', flip);
      card.addEventListener('keydown', function (e) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); } });
      stage.appendChild(h('div', { class: 'row between small faint mb-1' }, h('span', null, 'Card ' + (i + 1) + ' of ' + cards.length), h('span', null, 'Box ' + (rec ? rec.box : 1) + ' of 5')));
      stage.appendChild(JSA.ui.bar(U.pct(i, cards.length), 'thin'));
      stage.appendChild(h('div', { class: 'mt-2' }, card));
      stage.appendChild(h('div', { class: 'mt-2' }, btns));
      card.focus();
    }
    show();
  }

  function leitnerBoxes(sid) {
    var p = JSA.store.prog(sid);
    var counts = [0, 0, 0, 0, 0];
    Object.keys(p.flashcards).forEach(function (k) { var b = p.flashcards[k].box || 1; counts[b - 1]++; });
    var labels = ['Every day', 'Every 2 days', 'Every 4 days', 'Every 8 days', 'Every 16 days'];
    return h('div', { class: 'leitner' }, counts.map(function (c, i) {
      return h('div', { class: 'box' }, h('b', null, c), h('div', { class: 'tiny', style: { fontWeight: 700 } }, 'Box ' + (i + 1)), h('span', null, labels[i]));
    }));
  }

  JSA.pages.revision = {
    render: function (el, params) {
      var S = JSA.store;
      var sid = S.currentStudentId();
      if (!sid) { el.appendChild(JSA.ui.empty('👀', 'Pick a student', 'Choose a student from the profile menu.')); return; }
      var p = S.prog(sid);
      JSA.setTitle('Revision');

      if (params[0] === 'flashcards') { flashSession(el, sid); return; }
      if (params[0] === 'weekly') {
        var since = Date.now() - 8 * 864e5;
        var recent = JSA.syllabus.all().filter(function (x) { var r = p.lessons[x.id]; return r && r.completedAt && r.completedAt >= since; }).map(function (x) { return x.id; });
        var weak = JSA.game.weakTopics(sid).slice(0, 4).map(function (w) { return w.id; });
        var ids = recent.concat(weak.filter(function (w) { return recent.indexOf(w) === -1; }));
        if (ids.length < 2) ids = JSA.doneIds(sid).slice(-5);
        JSA.startTest(el, { ids: ids, n: 10, testId: 'revision', title: 'Weekly revision quiz', eyebrow: '🔁 This week + weak spots' });
        return;
      }
      if (params[0] === 'wrong') {
        el.appendChild(h('div', { class: 'page-head' }, h('div', { class: 'grow' }, h('div', { class: 'eyebrow' }, '🎯 Second chances'), h('h1', null, 'Retry wrong answers'),
          h('p', null, 'These are questions you got wrong before. Get them right now and they leave this list — that is how mistakes turn into skills.')),
          h('a', { class: 'btn btn-ghost', href: '#/revision' }, U.iconEl('chevronLeft', 16), 'Revision')));
        var keys = wrongKeys(sid).slice(0, 15);
        if (!keys.length) { el.appendChild(JSA.ui.empty('🌟', 'Nothing to retry', 'You have no wrong answers waiting. Brilliant!')); return; }
        var list = h('div', { class: 'stack' });
        keys.forEach(function (k, i) {
          var q = questionByKey(k);
          if (!q) return;
          var meta = JSA.syllabus.get(q._lesson);
          list.appendChild(h('div', { class: 'tiny faint', style: { marginBottom: '-8px' } }, 'From ' + JSA.syllabus.number(q._lesson) + ' ' + meta.title));
          list.appendChild(JSA.Q.render(q, { key: k, lessonId: q._lesson, sid: S.isTeacher() ? null : sid, teacherView: S.isTeacher(), isChallenge: !!q._challenge, number: 'R' + (i + 1) }));
        });
        el.appendChild(list);
        return;
      }

      /* ---------- overview ---------- */
      el.appendChild(h('div', { class: 'page-head' }, h('div', { class: 'grow' }, h('div', { class: 'eyebrow' }, 'Remember it for good'), h('h1', null, 'Revision'),
        h('p', null, 'Learning something once isn\'t enough — your brain keeps what it practises. A few minutes of revision each day makes everything stick.'))));

      var due = JSA.game.dueCards(sid).length;
      var wrong = wrongKeys(sid).length;
      var doneCount = JSA.doneIds(sid).length;
      el.appendChild(h('div', { class: 'grid grid-3' },
        h('div', { class: 'card stack-sm hoverable' }, h('div', { style: { fontSize: '1.8rem' } }, '🃏'), h('h3', { class: 'mb-0' }, 'Flashcards'),
          h('p', { class: 'small muted mb-0 grow' }, due ? U.plural(due, 'card') + ' due today.' : 'No cards due right now.'),
          h('a', { class: 'btn ' + (due ? 'btn-primary' : ''), href: '#/revision/flashcards' }, due ? 'Review now' : 'Open')),
        h('div', { class: 'card stack-sm hoverable' }, h('div', { style: { fontSize: '1.8rem' } }, '🎯'), h('h3', { class: 'mb-0' }, 'Retry wrong answers'),
          h('p', { class: 'small muted mb-0 grow' }, wrong ? U.plural(wrong, 'question') + ' to try again.' : 'Nothing to retry. Great work!'),
          h('a', { class: 'btn ' + (wrong ? 'btn-primary' : ''), href: '#/revision/wrong' }, 'Retry')),
        h('div', { class: 'card stack-sm hoverable' }, h('div', { style: { fontSize: '1.8rem' } }, '🔁'), h('h3', { class: 'mb-0' }, 'Weekly revision quiz'),
          h('p', { class: 'small muted mb-0 grow' }, 'This week\'s lessons plus your weak spots. ' + (p.tests.revision ? 'Best: ' + p.tests.revision.best + '%' : '')),
          doneCount ? h('a', { class: 'btn', href: '#/revision/weekly' }, 'Start quiz') : h('span', { class: 'faint small' }, 'Finish a lesson first'))));

      /* recommendations */
      var weak = JSA.game.weakTopics(sid);
      var recs = h('div', { class: 'stack-sm' });
      weak.slice(0, 6).forEach(function (w) {
        var m = JSA.syllabus.get(w.id);
        var action = w.unfinished && !w.reasons.length ? 'Finish it' : 'Revise';
        recs.appendChild(h('div', { class: 'task' },
          h('span', { class: 'tcheck', style: { borderColor: 'var(--orange)', color: 'var(--orange)' } }, w.weight >= 4 ? '!!' : '!'),
          h('div', { class: 'grow' }, h('div', { class: 'ttitle' }, JSA.syllabus.number(w.id) + ' ' + m.title),
            h('div', { class: 'tsub' }, (w.reasons.length ? w.reasons.join(' · ') : '') + (w.unfinished ? (w.reasons.length ? ' · ' : '') + 'not finished yet' : ''))),
          h('a', { class: 'btn btn-sm', href: '#/lesson/' + w.id + (w.unfinished ? '' : '/learn') }, action),
          h('a', { class: 'btn btn-sm btn-ghost', href: '#/lesson/' + w.id + '/quiz' }, 'Quiz')));
      });
      el.appendChild(h('section', { class: 'section-block' }, h('div', { class: 'section-label' }, h('h3', null, '🧭 Recommended for you')),
        weak.length ? h('div', { class: 'card' }, h('p', { class: 'small muted' }, 'Worked out from your quiz scores, wrong answers and unfinished lessons.'), recs)
          : JSA.ui.empty('💪', 'No weak spots found', 'When a quiz or question trips you up it will appear here with a suggestion.')));

      /* previous lesson recap */
      var last = JSA.syllabus.all().filter(function (x) { var r = p.lessons[x.id]; return r && r.status === 'completed'; })
        .sort(function (a, b) { return p.lessons[b.id].completedAt - p.lessons[a.id].completedAt; })[0];
      if (last) {
        var it = JSA.getItem(last.id);
        if (it && it.summary) {
          el.appendChild(h('section', { class: 'section-block' }, h('div', { class: 'section-label' }, h('h3', null, '⏪ Last time you learned…')),
            h('div', { class: 'card' }, h('div', { class: 'row between mb-1' }, h('h3', { class: 'mb-0' }, JSA.syllabus.number(last.id) + ' ' + last.title), h('a', { class: 'btn btn-sm', href: '#/lesson/' + last.id + '/' + (it.kind === 'project' ? 'finish' : 'summary') }, 'Open')),
              h('ul', { class: 'objective-list' }, it.summary.map(function (s) { return h('li', { html: md(s) }); })),
              h('p', { class: 'small faint mb-0' }, 'Can you explain each point to someone else without looking? That\'s the best test of understanding.'))));
        }
      }

      /* leitner */
      el.appendChild(h('section', { class: 'section-block' }, h('div', { class: 'section-label' }, h('h3', null, '📦 Your flashcard boxes')),
        h('div', { class: 'card' }, h('p', { class: 'small muted' }, 'Every card starts in Box 1. Each time you know it, it moves up a box and comes back less often. Miss it and it goes back to Box 1.'), leitnerBoxes(sid))));
    }
  };
})();
