/* Code Playground — HTML / CSS / JS editors, sandboxed preview, console,
   saved snippets, example collection and project workspaces */
(function () {
  'use strict';
  var JSA = window.JSA;
  var U = JSA.util;
  var h = U.h;

  var DRAFT_KEY = 'jsacademy.pgdraft.';
  var BLANK = {
    title: 'My code',
    html: '',
    css: '',
    js: '// Welcome to the Code Playground!\n// Type some JavaScript and press Run (or Ctrl/⌘ + Enter).\n\nconsole.log("Hello, coder!");\n'
  };
  var pending = null;

  /* Open any code in the playground (used by lesson runners, solutions, teacher views) */
  JSA.openInPlayground = function (src) {
    pending = { title: src.title || 'Untitled', html: src.html || '', css: src.css || '', js: src.js || '' };
    JSA.go('#/playground/open');
  };

  function draftKey() { return DRAFT_KEY + (JSA.store.currentStudentId() || 'teacher'); }
  function readDraft() { try { var d = JSON.parse(localStorage.getItem(draftKey()) || 'null'); return d && typeof d.js === 'string' ? d : null; } catch (e) { return null; } }
  function writeDraft(d) { try { localStorage.setItem(draftKey(), JSON.stringify(d)); } catch (e) { /* storage full — ignore */ } }

  function fullDocument(c) {
    return '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>' +
      U.esc(c.title || 'My page') + '</title>\n<style>\n' + (c.css || '') + '\n</style>\n</head>\n<body>\n' + (c.html || '') +
      '\n<script>\n' + (c.js || '').replace(/<\/script/gi, '<\\/script') + '\n</' + 'script>\n</body>\n</html>\n';
  }

  function examplesModal(onPick) {
    var list = JSA.EXAMPLES || [];
    if (!list.length) { JSA.ui.toast('No examples yet', 'The examples file has not loaded.', { icon: '📚' }); return; }
    var cats = [];
    list.forEach(function (e) { if (cats.indexOf(e.category) === -1) cats.push(e.category); });
    var grid = h('div', { class: 'grid grid-auto-sm' });
    var tabs = h('div', { class: 'tabs mb-2' });
    var m;
    function draw(cat) {
      tabs.querySelectorAll('.tab').forEach(function (t) { t.classList.toggle('active', t.dataset.cat === cat); });
      U.clear(grid);
      list.filter(function (e) { return cat === 'All' || e.category === cat; }).forEach(function (e) {
        grid.appendChild(h('button', { class: 'card flat hoverable', style: { textAlign: 'left', font: 'inherit', color: 'inherit', cursor: 'pointer' }, onClick: function () { m.close(); onPick(e); } },
          h('div', { class: 'row between mb-1' }, h('span', { style: { fontSize: '1.6rem' } }, e.emoji || '📄'), JSA.ui.levelChip(e.level)),
          h('div', { style: { fontWeight: 800 } }, e.title),
          h('div', { class: 'small muted mt-1' }, e.description)));
      });
    }
    ['All'].concat(cats).forEach(function (c) {
      var b = h('button', { class: 'tab', dataset: { cat: c } }, c);
      b.addEventListener('click', function () { draw(c); });
      tabs.appendChild(b);
    });
    m = JSA.ui.modal({ title: '📚 Example collection', wide: true, content: h('div', null, h('p', { class: 'muted' }, 'Open an example, run it, then change things to see what happens. Your own code is kept as a draft.'), tabs, grid) });
    draw('All');
  }

  function snippetsModal(sid, onPick) {
    var p = JSA.store.prog(sid);
    var m;
    function body() {
      if (!p.snippets.length) return JSA.ui.empty('💾', 'Nothing saved yet', 'Press **Save** in the playground to keep your code here.');
      return h('div', { class: 'stack-sm' }, p.snippets.map(function (s) {
        return h('div', { class: 'task' },
          h('span', { class: 'tcheck' }, '📄'),
          h('div', { class: 'grow' }, h('div', { class: 'ttitle' }, s.title || 'Untitled'), h('div', { class: 'tsub' }, 'Saved ' + U.relTime(s.at) + ' · ' + (s.js || '').split('\n').length + ' lines of JS')),
          h('button', { class: 'btn btn-sm btn-primary', onClick: function () { m.close(); onPick(s); } }, 'Open'),
          h('button', {
            class: 'btn btn-sm btn-ghost btn-icon', title: 'Delete', html: U.icon('trash', 15), onClick: function () {
              JSA.ui.confirm('Delete "' + (s.title || 'Untitled') + '"?', 'This saved code will be removed from this browser.', 'Delete', true).then(function (ok) {
                if (ok) { JSA.store.deleteSnippet(sid, s.id); m.close(); snippetsModal(sid, onPick); }
              });
            }
          }));
      }));
    }
    m = JSA.ui.modal({ title: '💾 My saved code', content: body() });
  }

  JSA.pages.playground = {
    render: function (el, params) {
      var S = JSA.store;
      var sid = S.currentStudentId();
      var mode = params[0] || '';
      var projectId = mode === 'project' ? params[1] : null;
      var project = projectId ? JSA.getItem(projectId) : null;
      var snippetId = null;
      var start;
      var resetTo;

      if (project) {
        var rec = sid ? S.projectRec(sid, projectId) : null;
        resetTo = { title: project.title, html: project.starter.html || '', css: project.starter.css || '', js: project.starter.js || '' };
        start = rec && rec.code ? Object.assign({ title: project.title }, rec.code) : resetTo;
        if (sid && !rec) S.setProjectField(sid, projectId, 'status', 'started');
      } else if (mode === 'open' && pending) {
        start = pending; resetTo = pending; pending = null;
      } else if (mode === 'example') {
        var ex = (JSA.EXAMPLES || []).filter(function (e) { return e.id === params[1]; })[0];
        start = resetTo = ex ? { title: ex.title, html: ex.html, css: ex.css, js: ex.js } : BLANK;
      } else {
        start = readDraft() || BLANK;
        resetTo = BLANK;
        snippetId = start.snippetId || null;
      }
      JSA.setTitle(project ? 'Project: ' + project.title : 'Code Playground');

      /* ---------- toolbar ---------- */
      var titleInput = h('input', { class: 'pg-title-input', value: start.title || 'My code', 'aria-label': 'Title of your code', maxlength: 60 });
      var runBtn = h('button', { class: 'btn btn-primary', title: 'Run (Ctrl/⌘ + Enter)' }, U.iconEl('play', 16), 'Run');
      var autoCb = h('input', { type: 'checkbox' });
      var autoLbl = h('label', { class: 'check small', title: 'Re-run automatically a moment after you stop typing' }, autoCb, 'Auto-run');
      var toolbar = h('div', { class: 'pg-toolbar' },
        project ? h('a', { class: 'btn btn-ghost btn-icon', href: '#/lesson/' + projectId + '/build', title: 'Back to the project instructions', html: U.icon('chevronLeft') }) : null,
        titleInput, runBtn, autoLbl,
        h('span', { class: 'spacer', style: { flex: 1 } }),
        project ? null : h('button', { class: 'btn btn-sm', onClick: function () { examplesModal(function (e) { load({ title: e.title, html: e.html, css: e.css, js: e.js }, true); }); } }, U.iconEl('book', 15), 'Examples'),
        !project && sid ? h('button', { class: 'btn btn-sm', onClick: function () { snippetsModal(sid, function (s) { snippetId = s.id; load(s, true); }); } }, U.iconEl('inbox', 15), 'My code') : null,
        !project && sid ? h('button', { class: 'btn btn-sm', onClick: saveSnippet }, U.iconEl('save', 15), 'Save') : null,
        h('button', { class: 'btn btn-sm btn-ghost', title: project ? 'Go back to the starter code' : 'Start again from the code this page opened with', onClick: resetCode }, U.iconEl('reset', 15), project ? 'Starter code' : 'Reset'),
        !project ? h('button', { class: 'btn btn-sm btn-ghost', title: 'New empty file', onClick: newCode }, U.iconEl('plus', 15), 'New') : null,
        h('button', { class: 'btn btn-sm btn-ghost btn-icon', title: 'Download as a web page (.html) you can open anywhere', html: U.icon('download', 16), onClick: downloadPage }));
      el.appendChild(toolbar);

      if (project) {
        el.appendChild(h('div', { class: 'callout blue mb-2', style: { padding: '10px 14px' } }, h('div', { class: 'callout-icon' }, project.emoji || '🏗️'),
          h('div', { class: 'callout-body small' }, h('b', null, 'Project workspace. '), sid ? 'Your code saves automatically as you type. ' : 'Teacher mode: changes here are not saved. ',
            h('a', { href: '#/lesson/' + projectId + '/build' }, 'Steps & hints'), ' · ', h('a', { href: '#/lesson/' + projectId + '/brief' }, 'Requirements'))));
      }

      /* ---------- editors ---------- */
      var editors = {};
      var activeTab = 'js';
      var tabBar = h('div', { class: 'tabs', role: 'tablist' });
      var edHost = h('div', { style: { flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' } });
      var TABS = [['js', 'JavaScript'], ['html', 'HTML'], ['css', 'CSS']];
      var schedule = U.debounce(function () { persist(); if (autoCb.checked) run(true); }, 700);
      TABS.forEach(function (t) {
        var b = h('button', { class: 'tab', role: 'tab', dataset: { tab: t[0] } }, t[1], h('span', { class: 'tiny faint', id: 'pg-count-' + t[0] }));
        b.addEventListener('click', function () { showTab(t[0]); });
        tabBar.appendChild(b);
        var wrap = h('div', { style: { flex: 1, minHeight: 0, display: 'none', flexDirection: 'column' } });
        edHost.appendChild(wrap);
        editors[t[0]] = { wrap: wrap, ed: new JSA.Editor(wrap, { value: start[t[0]] || '', lang: t[0], label: t[1] + ' editor', onRun: function () { run(); }, onChange: function () { countLines(); schedule(); } }) };
        editors[t[0]].ed.el.style.flex = '1';
      });
      function showTab(k) {
        activeTab = k;
        TABS.forEach(function (t) {
          editors[t[0]].wrap.style.display = t[0] === k ? 'flex' : 'none';
          tabBar.querySelector('[data-tab="' + t[0] + '"]').classList.toggle('active', t[0] === k);
        });
        editors[k].ed.focus();
      }
      function countLines() {
        TABS.forEach(function (t) {
          var v = editors[t[0]].ed.getValue().trim();
          var c = document.getElementById('pg-count-' + t[0]);
          if (c) c.textContent = v ? ' ' + v.split('\n').length : '';
        });
      }
      var leftPane = h('div', { class: 'pg-pane' }, tabBar, edHost,
        h('div', { class: 'tiny faint' }, 'Tips: Tab indents · Ctrl/⌘ + Enter runs · HTML goes inside <body> · Your JavaScript runs after the HTML loads.'));

      /* ---------- output ---------- */
      var previewWrap = h('div', { class: 'preview-wrap' }, h('span', { class: 'preview-label' }, 'PAGE'));
      var outPane = h('div', { class: 'pg-out' }, previewWrap);
      var consoleView = new JSA.ui.ConsoleView(outPane, {
        onErrorLine: function (line) { showTab('js'); editors.js.ed.markError(line); }
      });
      var sandbox = new JSA.Sandbox({
        container: previewWrap,
        title: 'Your page',
        onLog: function (l) { consoleView.log(l); },
        onTable: function (t) { consoleView.table(t); },
        onClear: function () { consoleView.clear(false); },
        onError: function (e) { consoleView.error(e); if (e.line) editors.js.ed.markError(e.line); },
        onDone: function () { if (!consoleView.count) consoleView.system('(Your code ran. Nothing was printed with console.log.)'); }
      });
      el.appendChild(h('div', { class: 'pg' }, leftPane, outPane));

      function current() {
        return { title: titleInput.value.trim() || 'My code', html: editors.html.ed.getValue(), css: editors.css.ed.getValue(), js: editors.js.ed.getValue() };
      }
      function run(silent) {
        consoleView.clear(false);
        editors.js.ed.markError(null);
        consoleView.setStatus('ran ' + new Date().toLocaleTimeString());
        sandbox.run(current());
        if (!silent && sid) S.countRun(sid);
      }
      function persist() {
        var c = current();
        if (project) { if (sid) S.saveProjectCode(sid, projectId, { html: c.html, css: c.css, js: c.js }); return; }
        c.snippetId = snippetId;
        writeDraft(c);
      }
      function load(c, runIt) {
        titleInput.value = c.title || 'My code';
        editors.html.ed.setValue(c.html || '');
        editors.css.ed.setValue(c.css || '');
        editors.js.ed.setValue(c.js || '');
        countLines();
        persist();
        consoleView.clear(true);
        showTab(c.js || !c.html ? 'js' : 'html');
        if (runIt) run(true);
      }
      function resetCode() {
        JSA.ui.confirm(project ? 'Go back to the starter code?' : 'Reset the code?', project ? 'Your project code will be replaced by the starter code. This can\'t be undone.' : 'Your changes will be replaced with the code this page opened with.', 'Reset', true).then(function (ok) {
          if (ok) load(resetTo, false);
        });
      }
      function newCode() {
        snippetId = null;
        load({ title: 'My code', html: '', css: '', js: '' }, false);
      }
      function saveSnippet() {
        var c = current();
        snippetId = S.saveSnippet(sid, { id: snippetId || undefined, title: c.title, html: c.html, css: c.css, js: c.js });
        persist();
        JSA.ui.toast('Saved!', '"' + c.title + '" is in **My code**.', { icon: '💾', ms: 2200 });
      }
      function downloadPage() {
        var c = current();
        var name = (c.title || 'my-page').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'my-page';
        U.download(name + '.html', fullDocument(c), 'text/html');
      }
      runBtn.addEventListener('click', function () { run(); });
      titleInput.addEventListener('input', schedule);
      autoCb.addEventListener('change', function () { if (autoCb.checked) run(true); });

      countLines();
      showTab(!start.js && start.html ? 'html' : 'js');
      if (mode === 'open' || mode === 'example' || project) persist();
      // run straight away if there is a page to show
      if ((start.html && start.html.trim()) || mode === 'example' || mode === 'open') run(true);
      return function () { persist(); sandbox.stop(); };
    }
  };
})();
