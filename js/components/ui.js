/* =====================================================================
   Shared UI components: toasts, modals, rings, console view, runner,
   level chips, status dots, empty states
   ===================================================================== */
(function () {
  'use strict';
  var JSA = (window.JSA = window.JSA || {});
  var U = JSA.util;
  var h = U.h;

  /* ---------- toasts ---------- */
  var toastBox = null;
  function toast(title, text, opts) {
    opts = opts || {};
    if (!toastBox) { toastBox = h('div', { class: 'toasts', role: 'status', 'aria-live': 'polite' }); document.body.appendChild(toastBox); }
    var el = h('div', { class: 'toast ' + (opts.kind || '') },
      h('div', { class: 'ticon' }, opts.icon || '✨'),
      h('div', null, h('b', null, title), text ? h('span', { html: U.md(text) }) : null));
    toastBox.appendChild(el);
    var t = setTimeout(close, opts.ms || 3600);
    el.addEventListener('click', close);
    function close() { clearTimeout(t); el.classList.add('out'); setTimeout(function () { el.remove(); }, 320); }
    while (toastBox.children.length > 4) toastBox.firstChild.remove();
  }

  /* ---------- modal ---------- */
  function modal(opts) {
    var back = h('div', { class: 'modal-back', role: 'dialog', 'aria-modal': 'true' });
    var closeBtn = h('button', { class: 'btn btn-ghost btn-icon', 'aria-label': 'Close', html: U.icon('x') });
    var body = h('div', { class: 'modal-body' });
    var foot = h('div', { class: 'modal-foot' });
    var box = h('div', { class: 'modal ' + (opts.wide ? 'wide' : '') },
      h('div', { class: 'modal-head' }, h('h2', null, opts.title || ''), closeBtn), body);
    if (opts.content) U.append(body, typeof opts.content === 'function' ? opts.content(close) : opts.content);
    if (opts.actions && opts.actions.length) {
      opts.actions.forEach(function (a) {
        foot.appendChild(h('button', {
          class: 'btn ' + (a.class || ''), onClick: function () {
            var r = a.onClick ? a.onClick(close) : undefined;
            if (r !== false) close();
          }
        }, a.label));
      });
      box.appendChild(foot);
    }
    back.appendChild(box);
    document.body.appendChild(back);
    var prevFocus = document.activeElement;
    function close() {
      back.remove();
      document.removeEventListener('keydown', onKey);
      if (opts.onClose) opts.onClose();
      if (prevFocus && prevFocus.focus) try { prevFocus.focus(); } catch (e) { /* ignore */ }
    }
    function onKey(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', onKey);
    closeBtn.addEventListener('click', close);
    back.addEventListener('mousedown', function (e) { if (e.target === back) close(); });
    setTimeout(function () { var f = box.querySelector('input,textarea,select,button.btn-primary'); if (f) f.focus(); }, 30);
    return { close: close, body: body, box: box };
  }
  function confirmBox(title, text, okLabel, danger) {
    return new Promise(function (resolve) {
      var answered = false;
      modal({
        title: title,
        content: h('div', { class: 'prose', html: U.md(text) }),
        actions: [
          { label: 'Cancel', class: 'btn-ghost', onClick: function () { answered = true; resolve(false); } },
          { label: okLabel || 'OK', class: danger ? 'btn-danger' : 'btn-primary', onClick: function () { answered = true; resolve(true); } }
        ],
        onClose: function () { if (!answered) resolve(false); }
      });
    });
  }

  /* ---------- progress ring ---------- */
  function ring(pct, size, stroke, label, sub, color) {
    size = size || 96; stroke = stroke || 10;
    var r = (size - stroke) / 2;
    var c = 2 * Math.PI * r;
    var off = c * (1 - Math.max(0, Math.min(100, pct || 0)) / 100);
    var wrap = h('div', { class: 'ring', style: { width: size + 'px', height: size + 'px' } });
    wrap.innerHTML = '<svg width="' + size + '" height="' + size + '"><circle class="ring-bg" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke-width="' + stroke + '"/>' +
      '<circle class="ring-fg" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke-width="' + stroke + '" stroke-dasharray="' + c + '" stroke-dashoffset="' + c + '"' + (color ? ' style="stroke:' + color + '"' : '') + '/></svg>';
    wrap.appendChild(h('div', { class: 'ring-label', style: { fontSize: Math.round(size / 4.2) + 'px' } }, label != null ? label : Math.round(pct) + '%', sub ? h('small', null, sub) : null));
    requestAnimationFrame(function () { requestAnimationFrame(function () { var fg = wrap.querySelector('.ring-fg'); if (fg) fg.style.strokeDashoffset = off; }); });
    return wrap;
  }
  function bar(pct, cls) { return h('div', { class: 'progress ' + (cls || '') }, h('span', { style: { width: Math.max(0, Math.min(100, pct || 0)) + '%' } })); }

  function levelChip(n) {
    var lv = JSA.syllabus.level(n);
    return h('span', { class: 'lvl-chip', style: { '--h': lv ? lv.hue : 45 } }, (lv ? lv.emoji + ' ' : '') + 'Level ' + n);
  }
  function statusDot(status, locked) {
    if (locked) return h('span', { class: 'status-dot', title: 'Locked', html: U.icon('lock', 13) });
    if (status === 'done') return h('span', { class: 'status-dot done', title: 'Completed' }, '✓');
    if (status === 'review') return h('span', { class: 'status-dot review', title: 'Completed — revision recommended' }, '!');
    if (status === 'started') return h('span', { class: 'status-dot prog', title: 'In progress' });
    return h('span', { class: 'status-dot', title: 'Not started' });
  }
  function empty(emoji, title, text, action) {
    return h('div', { class: 'empty' }, h('div', { class: 'em' }, emoji), h('h3', null, title), text ? h('p', { html: U.md(text) }) : null, action || null);
  }
  function pathPill(path) {
    return path === 'challenger'
      ? h('span', { class: 'pill purple', title: 'Challenger path: faster pace, harder problems' }, '⚡ Challenger')
      : h('span', { class: 'pill teal', title: 'Explorer path: steadier pace, more visuals and practice' }, '🧭 Explorer');
  }

  /* ---------- console view ---------- */
  function ConsoleView(container, opts) {
    opts = opts || {};
    this.body = h('div', { class: 'console-body' });
    this.clearBtn = h('button', { class: 'btn btn-sm', style: { padding: '3px 8px' }, title: 'Clear console', html: U.icon('eraser', 13) });
    this.status = h('span', { class: 'tiny', style: { fontWeight: 600, letterSpacing: 0 } });
    this.el = h('div', { class: 'console ' + (opts.class || ''), role: 'log', 'aria-live': 'polite' },
      h('div', { class: 'console-head' }, h('span', { html: U.icon('terminal', 14) }), 'CONSOLE', this.status, h('span', { class: 'spacer' }), this.clearBtn),
      this.body);
    if (opts.height) this.el.style.height = opts.height + 'px';
    if (opts.maxHeight) this.el.style.maxHeight = opts.maxHeight + 'px';
    container.appendChild(this.el);
    var self = this;
    this.clearBtn.addEventListener('click', function () { self.clear(true); });
    this.onErrorLine = opts.onErrorLine || null;
    this.clear(true);
  }
  ConsoleView.prototype.clear = function (showEmpty) {
    U.clear(this.body);
    this.count = 0;
    if (showEmpty) this.body.appendChild(h('div', { class: 'console-empty' }, 'Output appears here. Press Run ▶'));
    this.setStatus('');
  };
  ConsoleView.prototype._first = function () { if (!this.count) U.clear(this.body); this.count++; };
  ConsoleView.prototype.log = function (entry) {
    this._first();
    this.body.appendChild(h('div', { class: 'console-line ' + (entry.level === 'log' ? '' : entry.level) }, entry.text));
    this.el.scrollTop = this.el.scrollHeight;
  };
  ConsoleView.prototype.table = function (t) {
    this._first();
    var tbl = h('table', null, h('tr', null, t.cols.map(function (c) { return h('th', null, c); })),
      t.rows.map(function (r) { return h('tr', null, t.cols.map(function (c) { return h('td', null, r[c] !== undefined ? String(r[c]) : ''); })); }));
    this.body.appendChild(h('div', { class: 'console-line' }, tbl));
  };
  ConsoleView.prototype.system = function (text) {
    this._first();
    this.body.appendChild(h('div', { class: 'console-line sys' }, text));
  };
  ConsoleView.prototype.error = function (fe) {
    this._first();
    var where = fe.line ? ' (line ' + fe.line + ')' : '';
    this.body.appendChild(h('div', { class: 'friendly-error' },
      h('h5', null, '🐞 ' + fe.title + where),
      h('p', { html: U.md(fe.explain) }),
      h('p', { class: 'tip', html: '💡 ' + U.md(fe.tip) }),
      h('div', { class: 'raw' }, fe.raw)));
    this.el.scrollTop = this.el.scrollHeight;
    if (fe.line && this.onErrorLine) this.onErrorLine(fe.line);
  };
  ConsoleView.prototype.setStatus = function (t) { this.status.textContent = t ? '· ' + t : ''; };

  /* ---------- runner: editor + console (+ preview) ---------- */
  /* opts: { js, html, css, editable, preview:'auto'|true|false, label, onRun, minHeight, openInPlayground } */
  function Runner(container, opts) {
    opts = opts || {};
    var self = this;
    this.opts = opts;
    this.original = opts.js || '';
    var usesPage = opts.preview === true || (opts.preview !== false && (!!(opts.html && opts.html.trim()) || /\bdocument\b/.test(opts.js || '')));
    this.el = h('div', { class: 'runner' });
    container.appendChild(this.el);
    var bar = h('div', { class: 'runner-bar' });
    this.runBtn = h('button', { class: 'btn btn-primary btn-sm', html: U.icon('play', 14) + ' Run' , title: 'Run (Ctrl/⌘ + Enter)' });
    var resetBtn = h('button', { class: 'btn btn-sm', html: U.icon('reset', 14) + ' Reset', title: 'Put the original code back' });
    bar.appendChild(this.runBtn);
    if (opts.editable !== false) bar.appendChild(resetBtn);
    if (opts.openInPlayground !== false) {
      bar.appendChild(h('button', {
        class: 'btn btn-sm btn-ghost', html: U.icon('external', 14) + ' Open in Playground',
        onClick: function () { JSA.openInPlayground({ title: opts.label || 'Lesson example', html: opts.html || '', css: opts.css || '', js: self.editor.getValue() }); }
      }));
    }
    bar.appendChild(h('span', { class: 'faint tiny hide-sm', style: { marginLeft: 'auto' } }, opts.editable === false ? '' : 'Edit the code and run it again — experimenting is how you learn!'));
    this.el.appendChild(bar);
    var edWrap = h('div');
    this.el.appendChild(edWrap);
    this.editor = new JSA.Editor(edWrap, { value: this.original, lang: 'js', readOnly: opts.editable === false, autoGrow: true, onRun: function () { self.run(); }, label: 'Example code' });
    var outWrap = h('div', { class: usesPage ? 'runner-split' : '' });
    this.el.appendChild(outWrap);
    if (usesPage) {
      this.previewWrap = h('div', { class: 'preview-wrap' }, h('span', { class: 'preview-label' }, 'PAGE'));
      outWrap.appendChild(this.previewWrap);
    }
    this.console = new ConsoleView(outWrap, { maxHeight: 320, onErrorLine: function (l) { self.editor.markError(l); } });
    this.sandbox = new JSA.Sandbox({
      container: this.previewWrap || null,
      hidden: !usesPage,
      onLog: function (l) { self.console.log(l); },
      onTable: function (t) { self.console.table(t); },
      onClear: function () { self.console.clear(false); },
      onError: function (e) { self.console.error(e); },
      onDone: function () { if (!self.console.count) self.console.system('(The code ran but printed nothing to the console.)'); }
    });
    this.runBtn.addEventListener('click', function () { self.run(); });
    resetBtn.addEventListener('click', function () { self.editor.setValue(self.original); self.console.clear(true); if (self.previewWrap) self.sandbox.stop(); });
    if (usesPage && opts.autorun !== false) setTimeout(function () { self.run(true); }, 50);
  }
  Runner.prototype.run = function (silent) {
    this.console.clear(false);
    this.editor.markError(null);
    this.console.setStatus('ran ' + new Date().toLocaleTimeString());
    this.sandbox.run({ html: this.opts.html || '', css: this.opts.css || '', js: this.editor.getValue() });
    if (!silent) {
      var sid = JSA.store.currentStudentId();
      if (sid) JSA.store.countRun(sid);
      if (this.opts.onRun) this.opts.onRun();
    }
  };
  Runner.prototype.destroy = function () { this.sandbox.stop(); };

  JSA.ui = {
    toast: toast, modal: modal, confirm: confirmBox, ring: ring, bar: bar, levelChip: levelChip, statusDot: statusDot,
    empty: empty, pathPill: pathPill, ConsoleView: ConsoleView, Runner: Runner
  };
})();
