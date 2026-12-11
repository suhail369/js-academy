/* =====================================================================
   App bootstrap: theme, shell (sidebar + topbar), hash router, toasts
   ===================================================================== */
(function () {
  'use strict';
  var JSA = (window.JSA = window.JSA || {});
  var U = JSA.util;
  var h = U.h;
  JSA.pages = JSA.pages || {};

  var S; // store
  var shell = null;
  var currentCleanup = null;

  /* ---------- theme ---------- */
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: light)') : null;
  function applyTheme() {
    var t = (S && S.settings().theme) || 'system';
    var resolved = t === 'system' ? (mq && mq.matches ? 'light' : 'dark') : t;
    document.documentElement.setAttribute('data-theme', resolved);
    var btn = document.getElementById('theme-btn');
    if (btn) btn.innerHTML = U.icon(resolved === 'dark' ? 'sun' : 'moon', 18);
  }
  if (mq && mq.addEventListener) mq.addEventListener('change', applyTheme);
  function toggleTheme() {
    var cur = document.documentElement.getAttribute('data-theme');
    S.setSetting('theme', cur === 'dark' ? 'light' : 'dark');
    applyTheme();
  }

  /* ---------- routes ---------- */
  var TEACHER_ONLY = { teacher: 1, guides: 1, schedule: 1, settings: 1 };
  var STUDENT_ONLY = { practice: 1, revision: 1, homework: 1, achievements: 1 };
  function parseHash() {
    var raw = (location.hash || '#/').replace(/^#\/?/, '');
    var q = raw.split('?');
    var parts = q[0].split('/').filter(Boolean).map(decodeURIComponent);
    var query = {};
    (q[1] || '').split('&').forEach(function (kv) { if (!kv) return; var p = kv.split('='); query[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || ''); });
    return { parts: parts, query: query, page: parts[0] || '' };
  }
  JSA.go = function (hash) { if (location.hash === hash) route(); else location.hash = hash; };
  JSA.setTitle = function (t) {
    document.title = (t ? t + ' · ' : '') + 'JS Academy';
    var el = document.getElementById('topbar-title');
    if (el) el.textContent = t || '';
  };

  function route() {
    var r = parseHash();
    var active = S.activeId();
    if (currentCleanup) { try { currentCleanup(); } catch (e) { console.error(e); } currentCleanup = null; }
    closeNav();
    if (!active || r.page === 'profiles') { renderProfiles(); return; }
    if (TEACHER_ONLY[r.page] && !S.isTeacher()) { JSA.go('#/'); return; }
    if (STUDENT_ONLY[r.page] && S.isTeacher()) {
      // teacher views student-only pages "as" a student
      if (!S.currentStudentId()) S.setViewAs(S.studentIds()[0]);
    }
    if (r.page === '' && S.isTeacher()) { JSA.go('#/teacher'); return; }
    ensureShell();
    updateNav(r.page);
    var content = document.getElementById('content');
    U.clear(content);
    content.className = 'content page-enter';
    void content.offsetWidth;
    var name = {
      '': 'dashboard', learn: 'curriculum', lesson: 'lesson', playground: 'playground', practice: 'practice',
      revision: 'revision', homework: 'homework', projects: 'projects', achievements: 'achievements',
      schedule: 'schedule', teacher: 'teacher', guides: 'guides', settings: 'settings'
    }[r.page];
    var page = name && JSA.pages[name];
    if (!page) {
      JSA.setTitle('Not found');
      content.appendChild(JSA.ui.empty('🧭', 'Page not found', 'That page doesn\'t exist.', h('a', { class: 'btn btn-primary', href: '#/' }, 'Go home')));
      return;
    }
    try {
      currentCleanup = page.render(content, r.parts.slice(1), r.query) || null;
    } catch (e) {
      console.error(e);
      content.appendChild(JSA.ui.empty('🐞', 'Something went wrong showing this page', 'Error: `' + (e && e.message) + '`. Try going back to the dashboard.', h('a', { class: 'btn btn-primary', href: '#/' }, 'Dashboard')));
    }
    window.scrollTo(0, 0);
  }
  JSA.rerender = route;

  /* ---------- shell ---------- */
  function navLink(href, iconName, label, page, extra) {
    return h('a', { class: 'nav-link', href: href, dataset: { page: page } }, h('span', { html: U.icon(iconName, 19) }), h('span', null, label), extra || null);
  }
  function buildSidebar() {
    var t = S.isTeacher();
    var items = [];
    if (t) {
      var pending = JSA.teacherPendingCount ? JSA.teacherPendingCount() : 0;
      items.push(h('div', { class: 'nav-section' }, 'Teacher'));
      items.push(navLink('#/teacher', 'chart', 'Overview', 'teacher'));
      items.push(navLink('#/teacher/students', 'users', 'Student reports', 'teacher/students'));
      items.push(navLink('#/teacher/assign', 'clipboard', 'Assign work', 'teacher/assign'));
      items.push(navLink('#/teacher/questions', 'edit', 'Question bank', 'teacher/questions'));
      items.push(navLink('#/teacher/submissions', 'inbox', 'Submissions', 'teacher/submissions', pending ? h('span', { class: 'count' }, pending) : null));
      items.push(navLink('#/schedule', 'calendar', '6-month timetable', 'schedule'));
      items.push(navLink('#/guides', 'book', 'Teacher guides', 'guides'));
      items.push(h('div', { class: 'nav-section' }, 'Course'));
      items.push(navLink('#/learn', 'layers', 'Curriculum', 'learn'));
      items.push(navLink('#/playground', 'code', 'Playground', 'playground'));
      items.push(navLink('#/projects', 'rocket', 'Projects', 'projects'));
      items.push(h('div', { class: 'nav-section' }, 'App'));
      items.push(navLink('#/settings', 'settings', 'Settings', 'settings'));
    } else {
      var sid = S.activeId();
      var hwOpen = JSA.game.assignmentsFor(sid).filter(function (a) { return !a.done; }).length;
      var due = JSA.game.dueCards(sid).length;
      items.push(h('div', { class: 'nav-section' }, 'Learn'));
      items.push(navLink('#/', 'home', 'Dashboard', ''));
      items.push(navLink('#/learn', 'layers', 'Curriculum', 'learn'));
      items.push(navLink('#/playground', 'code', 'Code playground', 'playground'));
      items.push(navLink('#/projects', 'rocket', 'Projects', 'projects'));
      items.push(h('div', { class: 'nav-section' }, 'Practise'));
      items.push(navLink('#/practice', 'target', 'Quizzes & tests', 'practice'));
      items.push(navLink('#/revision', 'refresh', 'Revision', 'revision', due ? h('span', { class: 'count', style: { background: 'var(--blue)' } }, due) : null));
      items.push(navLink('#/homework', 'clipboard', 'Homework', 'homework', hwOpen ? h('span', { class: 'count' }, hwOpen) : null));
      items.push(h('div', { class: 'nav-section' }, 'Me'));
      items.push(navLink('#/achievements', 'trophy', 'Achievements', 'achievements'));
    }
    var foot;
    if (t) {
      foot = h('div', { class: 'sidebar-foot' }, h('b', null, '🎓 Teacher mode'), h('div', null, 'Answers and teaching scripts are visible in lessons.'));
    } else {
      var st = JSA.game.stats(S.activeId());
      foot = h('div', { class: 'sidebar-foot' },
        h('div', { class: 'row between' }, h('b', null, st.rank.emoji + ' ' + st.rank.name), h('span', { class: 'faint' }, st.pct + '%')),
        h('div', { class: 'mt-1' }, JSA.ui.bar(st.pct, 'thin')),
        h('div', { class: 'tiny faint mt-1' }, st.completed + ' of ' + st.total + ' lessons & projects'));
    }
    return h('aside', { class: 'sidebar', id: 'sidebar', 'aria-label': 'Main navigation' },
      h('a', { class: 'brand', href: t ? '#/teacher' : '#/' },
        h('div', { class: 'brand-mark' }, 'JS'),
        h('div', null, h('div', { class: 'brand-name' }, 'JS Academy'), h('div', { class: 'brand-sub' }, 'Learn · Build · Play'))),
      items, foot);
  }
  function buildTopbar() {
    var active = S.activeId();
    var t = S.isTeacher();
    var stu = t ? null : S.student(active);
    var chips = [];
    if (!t) {
      var st = JSA.game.stats(active);
      chips.push(h('span', { class: 'chip-stat hide-sm', title: 'Learning streak (one missed day a week is forgiven)' }, h('span', { class: 'em' }, '🔥'), st.streak.current + (st.streak.current === 1 ? ' day' : ' days')));
      chips.push(h('a', { class: 'chip-stat', href: '#/achievements', style: { textDecoration: 'none', color: 'inherit' }, title: 'Experience points' }, h('span', { class: 'em' }, '⭐'), st.xp + ' XP'));
    }
    var dd = h('div', { class: 'dropdown' });
    var btn = h('button', { class: 'profile-btn', 'aria-haspopup': 'true', 'aria-expanded': 'false' },
      h('span', { class: 'avatar' }, t ? '🎓' : stu.avatar), h('span', { class: 'hide-sm' }, t ? 'Teacher' : stu.name), h('span', { html: U.icon('chevronDown', 16) }));
    var menu = h('div', { class: 'dropdown-menu', role: 'menu' });
    S.studentIds().forEach(function (id) {
      var s = S.student(id);
      menu.appendChild(h('button', { class: 'dropdown-item', role: 'menuitem', onClick: function () { switchTo(id); } },
        h('span', { class: 'avatar' }, s.avatar), h('span', null, s.name, h('small', null, (id === active ? 'Current · ' : '') + (s.path === 'challenger' ? 'Challenger path' : 'Explorer path')))));
    });
    menu.appendChild(h('button', { class: 'dropdown-item', role: 'menuitem', onClick: function () { switchTo('teacher'); } },
      h('span', { class: 'avatar' }, '🎓'), h('span', null, 'Teacher mode', h('small', null, S.settings().pinHash ? 'PIN protected' : 'Progress, assignments, guides'))));
    menu.appendChild(h('hr', { style: { margin: '6px 0' } }));
    menu.appendChild(h('button', { class: 'dropdown-item', role: 'menuitem', onClick: function () { S.setActive(null); JSA.go('#/profiles'); } },
      h('span', { html: U.icon('logout', 18) }), 'Switch profile'));
    dd.appendChild(btn); dd.appendChild(menu);
    btn.addEventListener('click', function (e) { e.stopPropagation(); dd.classList.toggle('open'); btn.setAttribute('aria-expanded', dd.classList.contains('open')); });
    return h('header', { class: 'topbar' },
      h('button', { class: 'btn btn-ghost btn-icon menu-btn', 'aria-label': 'Open menu', html: U.icon('menu'), onClick: openNav }),
      h('div', { class: 'topbar-title', id: 'topbar-title' }),
      h('div', { class: 'topbar-spacer' }),
      t && S.currentStudentId() ? h('span', { class: 'pill yellow hide-sm' }, 'Viewing as ' + S.student(S.currentStudentId()).name) : null,
      chips,
      h('button', { class: 'btn btn-ghost btn-icon', id: 'theme-btn', 'aria-label': 'Toggle dark/light mode', title: 'Dark / light mode', onClick: toggleTheme }),
      dd);
  }
  function ensureShell() {
    var root = document.getElementById('app');
    if (!shell) {
      U.clear(root);
      shell = h('div', { class: 'app', id: 'shell' }, h('div', { id: 'sidebar-slot' }), h('div', { class: 'scrim', onClick: closeNav }),
        h('div', { class: 'main' }, h('div', { id: 'topbar-slot' }), h('main', { class: 'content', id: 'content', tabindex: '-1' })));
      root.appendChild(shell);
    }
    refreshChrome();
  }
  function refreshChrome() {
    if (!shell) return;
    var sb = document.getElementById('sidebar-slot');
    var tb = document.getElementById('topbar-slot');
    var title = document.getElementById('topbar-title');
    var t = title ? title.textContent : '';
    U.clear(sb).appendChild(buildSidebar());
    U.clear(tb).appendChild(buildTopbar());
    // sidebar is the grid's first column: move it out of its slot wrapper
    sb.style.display = 'contents';
    tb.style.display = 'contents';
    var nt = document.getElementById('topbar-title');
    if (nt) nt.textContent = t;
    applyTheme();
    updateNav(parseHash().page);
  }
  JSA.refreshChrome = refreshChrome;
  function updateNav(page) {
    var r = parseHash();
    var key = r.parts.slice(0, 2).join('/');
    var links = document.querySelectorAll('.nav-link');
    var best = null;
    links.forEach(function (l) {
      var p = l.dataset.page;
      l.classList.remove('active');
      if (p === key || (p === r.page && (!best || best.dataset.page.length < p.length))) best = l;
    });
    if (r.page === 'lesson') best = document.querySelector('.nav-link[data-page="learn"]');
    if (best) best.classList.add('active');
  }
  function openNav() { if (shell) shell.classList.add('nav-open'); }
  function closeNav() { if (shell) shell.classList.remove('nav-open'); }

  /* ---------- profiles / switching ---------- */
  function switchTo(id) {
    if (id === 'teacher') {
      JSA.requestTeacher(function () { S.setActive('teacher'); shell = null; JSA.go('#/teacher'); });
      return;
    }
    S.setActive(id);
    shell = null;
    JSA.go('#/');
  }
  JSA.switchTo = switchTo;
  JSA.requestTeacher = function (onOk) {
    var pin = S.settings().pinHash;
    if (!pin) { onOk(); return; }
    var input = h('input', { class: 'input', type: 'password', inputmode: 'numeric', autocomplete: 'off', placeholder: 'Teacher PIN', 'aria-label': 'Teacher PIN' });
    var err = h('div', { class: 'small', style: { color: 'var(--red)', minHeight: '1.4em' } });
    var m = JSA.ui.modal({
      title: '🎓 Teacher mode',
      content: h('div', { class: 'stack' }, h('p', { class: 'muted mb-0' }, 'Enter the teacher PIN to see answers, scripts and student progress.'), input, err),
      actions: [
        { label: 'Cancel', class: 'btn-ghost' },
        { label: 'Unlock', class: 'btn-primary', onClick: function () { if (U.hash(input.value) === pin) { onOk(); return true; } err.textContent = 'That PIN is not right.'; input.select(); return false; } }
      ]
    });
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { if (U.hash(input.value) === pin) { m.close(); onOk(); } else { err.textContent = 'That PIN is not right.'; input.select(); } } });
  };
  function renderProfiles() {
    shell = null;
    var root = document.getElementById('app');
    U.clear(root);
    JSA.setTitle('Who is learning?');
    applyTheme();
    if (JSA.pages.profiles) JSA.pages.profiles.render(root);
  }

  /* ---------- global listeners ---------- */
  function wireEvents() {
    var xpBuffer = 0; var xpTimer = null;
    S.on('xp', function (e) {
      if (e.sid !== S.activeId()) return;
      xpBuffer += e.amount;
      clearTimeout(xpTimer);
      xpTimer = setTimeout(function () { if (xpBuffer > 0) JSA.ui.toast('+' + xpBuffer + ' XP', e.reason, { icon: '⭐', ms: 2200 }); xpBuffer = 0; }, 600);
    });
    S.on('badge', function (e) {
      if (e.sid !== S.activeId()) return;
      JSA.ui.toast('Badge unlocked: ' + e.badge.name, e.badge.desc, { icon: e.badge.emoji, kind: 'badge', ms: 5200 });
    });
    S.on('rank', function (e) {
      if (e.sid !== S.activeId()) return;
      JSA.ui.toast('New rank: ' + e.rank.name + '!', 'Your hard work is paying off.', { icon: e.rank.emoji, kind: 'badge', ms: 5200 });
    });
    S.on('storage-error', function () {
      JSA.ui.toast('Couldn’t save progress', 'Browser storage is full or blocked. Export a backup from Settings.', { icon: '⚠️', ms: 6000 });
    });
    var badgeCheck = U.debounce(function (sid) { if (sid && S.state.progress[sid]) JSA.game.checkBadges(sid); }, 400);
    var chromeRefresh = U.debounce(function () { if (shell) refreshChrome(); }, 300);
    S.on('change', function (e) {
      if (e && e.sid) badgeCheck(e.sid);
      chromeRefresh();
      if (e && e.remote) route();
    });
    window.addEventListener('hashchange', route);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeNav(); });
    document.addEventListener('click', function () { document.querySelectorAll('.dropdown.open').forEach(function (d) { d.classList.remove('open'); }); });
  }

  /* ---------- boot ---------- */
  function boot() {
    S = JSA.store;
    S.load();
    applyTheme();
    var root = document.getElementById('app');
    var label = h('p', null, 'Loading lessons…');
    root.appendChild(h('div', { class: 'loading-screen' }, h('div', null, h('div', { class: 'spinner' }), label)));
    JSA.loadContent(function (done, total) { label.textContent = 'Loading lessons… ' + Math.round((done / total) * 100) + '%'; }).then(function () {
      wireEvents();
      if (JSA.sync) JSA.sync.init();
      if (JSA.cloud) JSA.cloud.init();
      if (!S.storageOk) JSA.ui.toast('Progress can’t be saved', 'This browser is blocking local storage (private mode?). Progress will be lost when you close the page.', { icon: '⚠️', ms: 8000 });
      route();
      if (JSA.CONTENT.failed.length) console.warn('Content files missing or failed to load:', JSA.CONTENT.failed);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
