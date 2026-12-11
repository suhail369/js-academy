/* =====================================================================
   Syntax highlighter (JS / HTML / CSS) + lightweight code editor
   The editor is a real <textarea> (accessible, native undo, mobile
   keyboards) layered over a highlighted <pre>.
   ===================================================================== */
(function () {
  'use strict';
  var JSA = (window.JSA = window.JSA || {});
  var U = JSA.util;
  var esc = U.esc;

  var KW = 'break case catch class const continue debugger default delete do else export extends finally for function if import in instanceof let new of return super switch this throw try typeof var void while with yield async await static get set'.split(' ');
  var KWSET = {}; KW.forEach(function (k) { KWSET[k] = true; });
  var LIT = { 'true': 1, 'false': 1, 'null': 1, 'undefined': 1, 'NaN': 1, 'Infinity': 1 };

  function span(cls, text) { return '<span class="' + cls + '">' + esc(text) + '</span>'; }

  function highlightJS(code) {
    var out = '';
    var i = 0;
    var n = code.length;
    var lastSig = ''; // last significant token type for regex detection
    while (i < n) {
      var c = code[i];
      var rest;
      // comments
      if (c === '/' && code[i + 1] === '/') {
        var e = code.indexOf('\n', i); if (e === -1) e = n;
        out += span('tok-com', code.slice(i, e)); i = e; continue;
      }
      if (c === '/' && code[i + 1] === '*') {
        var e2 = code.indexOf('*/', i + 2); e2 = e2 === -1 ? n : e2 + 2;
        out += span('tok-com', code.slice(i, e2)); i = e2; continue;
      }
      // strings
      if (c === '"' || c === "'") {
        var j = i + 1;
        while (j < n && code[j] !== c && code[j] !== '\n') { if (code[j] === '\\') j++; j++; }
        j = Math.min(n, j + 1);
        out += span('tok-str', code.slice(i, j)); i = j; lastSig = 'val'; continue;
      }
      if (c === '`') {
        var k = i + 1;
        var buf = '`';
        out += '<span class="tok-str">';
        while (k < n && code[k] !== '`') {
          if (code[k] === '\\') { buf += code[k] + (code[k + 1] || ''); k += 2; continue; }
          if (code[k] === '$' && code[k + 1] === '{') {
            out += esc(buf); buf = '';
            var depth = 1; var s = k + 2;
            var m = s;
            while (m < n && depth > 0) { if (code[m] === '{') depth++; else if (code[m] === '}') depth--; if (depth > 0) m++; }
            out += '</span><span class="tok-punc">${</span>' + highlightJS(code.slice(s, m)) + '<span class="tok-punc">}</span><span class="tok-str">';
            k = m + 1; continue;
          }
          buf += code[k]; k++;
        }
        if (k < n) { buf += '`'; k++; }
        out += esc(buf) + '</span>'; i = k; lastSig = 'val'; continue;
      }
      // regex literal (heuristic)
      if (c === '/' && lastSig !== 'val') {
        var r = i + 1; var inClass = false; var ok = false;
        while (r < n && code[r] !== '\n') {
          if (code[r] === '\\') { r += 2; continue; }
          if (code[r] === '[') inClass = true;
          else if (code[r] === ']') inClass = false;
          else if (code[r] === '/' && !inClass) { ok = true; break; }
          r++;
        }
        if (ok) {
          r++; while (r < n && /[a-z]/i.test(code[r])) r++;
          out += span('tok-str', code.slice(i, r)); i = r; lastSig = 'val'; continue;
        }
      }
      // numbers
      if (/[0-9]/.test(c) || (c === '.' && /[0-9]/.test(code[i + 1] || ''))) {
        rest = /^(0[xob][0-9a-f_]+|[0-9_]*\.?[0-9_]+(e[+-]?[0-9]+)?n?)/i.exec(code.slice(i));
        var num = rest ? rest[0] : c;
        out += span('tok-num', num); i += num.length; lastSig = 'val'; continue;
      }
      // identifiers
      if (/[A-Za-z_$]/.test(c)) {
        rest = /^[A-Za-z0-9_$]+/.exec(code.slice(i));
        var word = rest[0];
        var after = code.slice(i + word.length);
        var prevChar = out.length ? code[i - 1] : '';
        if (KWSET[word] && prevChar !== '.') { out += span('tok-kw', word); lastSig = (word === 'this' || word === 'super') ? 'val' : 'kw'; }
        else if (LIT[word]) { out += span('tok-bool', word); lastSig = 'val'; }
        else if (/^\s*\(/.test(after)) { out += span('tok-fn', word); lastSig = 'val'; }
        else if (prevChar === '.') { out += span('tok-prop', word); lastSig = 'val'; }
        else { out += esc(word); lastSig = 'val'; }
        i += word.length; continue;
      }
      if (/\s/.test(c)) { out += c === '<' ? '&lt;' : c; i++; continue; }
      // punctuation / operators
      out += span('tok-punc', c);
      lastSig = (c === ')' || c === ']' || c === '}') ? 'val' : 'op';
      i++;
    }
    return out;
  }

  function highlightCSS(code) {
    var out = '';
    var re = /(\/\*[\s\S]*?(?:\*\/|$))|("[^"\n]*"?|'[^'\n]*'?)|([{}:;,()])|([^{}:;,()"'\/]+|\/)/g;
    var m;
    var inBlock = false;
    var afterColon = false;
    while ((m = re.exec(code))) {
      if (m[1]) out += span('tok-com', m[1]);
      else if (m[2]) out += span('tok-str', m[2]);
      else if (m[3]) {
        var ch = m[3];
        if (ch === '{') { inBlock = true; afterColon = false; }
        if (ch === '}') { inBlock = false; afterColon = false; }
        if (ch === ':' && inBlock) afterColon = true;
        if (ch === ';') afterColon = false;
        out += span('tok-punc', ch);
      } else {
        var t = m[4];
        if (!inBlock) out += span('tok-sel', t);
        else if (afterColon) {
          out += t.replace(/(#[0-9a-fA-F]{3,8}\b)|(-?\d*\.?\d+(?:px|rem|em|%|vh|vw|s|ms|deg|fr)?\b)|([^#\d-]+|[#\d-])/g, function (all, hex, num, other) {
            if (hex) return span('tok-num', hex);
            if (num) return span('tok-num', num);
            return span('tok-val', other);
          });
        } else out += span('tok-prop', t);
      }
    }
    return out;
  }

  function highlightHTML(code) {
    var out = '';
    var re = /(<!--[\s\S]*?(?:-->|$))|(<\/?)([A-Za-z][\w-]*)([^>]*)(>?)|([^<]+|<)/g;
    var m;
    while ((m = re.exec(code))) {
      if (m[1]) out += span('tok-com', m[1]);
      else if (m[2]) {
        out += span('tok-punc', m[2]) + span('tok-tag', m[3]);
        out += (m[4] || '').replace(/([\w-:@]+)(\s*=\s*)?("[^"]*"?|'[^']*'?|[^\s"'>]+)?|(\s+|\/)/g, function (all, name, eq, val, ws) {
          if (ws !== undefined) return esc(ws);
          return span('tok-attr', name) + (eq ? span('tok-punc', eq) : '') + (val ? span('tok-str', val) : '');
        });
        if (m[5]) out += span('tok-punc', m[5]);
      } else out += esc(m[6]);
    }
    return out;
  }

  function highlight(code, lang) {
    code = String(code == null ? '' : code);
    try {
      if (lang === 'css') return highlightCSS(code);
      if (lang === 'html') return highlightHTML(code);
      return highlightJS(code);
    } catch (e) {
      return esc(code);
    }
  }

  /* Read-only code block with optional "Try it" / "Copy" actions */
  function codeBlock(code, opts) {
    opts = opts || {};
    var h = U.h;
    var head = h('div', { class: 'code-head' },
      h('span', { class: 'dots' }, h('i'), h('i'), h('i')),
      h('span', null, opts.label || (opts.lang === 'html' ? 'HTML' : opts.lang === 'css' ? 'CSS' : 'JavaScript')),
      h('span', { class: 'spacer' }),
      opts.actions || null,
      h('button', {
        class: 'btn btn-sm', title: 'Copy code', 'aria-label': 'Copy code',
        onClick: function (e) {
          var b = e.currentTarget;
          U.copyText(code).then(function () { b.innerHTML = U.icon('check', 14) + ' Copied'; setTimeout(function () { b.innerHTML = U.icon('copy', 14); }, 1400); }, function () { /* ignore */ });
        },
        html: U.icon('copy', 14)
      })
    );
    var pre = h('pre');
    pre.innerHTML = highlight(code, opts.lang);
    return h('div', { class: 'code-block ' + (opts.class || '') }, opts.noHead ? null : head, pre);
  }

  /* ---------- Editor ---------- */
  function Editor(container, opts) {
    opts = opts || {};
    var self = this;
    var h = U.h;
    this.lang = opts.lang || 'js';
    this.onChange = opts.onChange || function () {};
    this.onRun = opts.onRun || null;
    this.gutter = h('div', { class: 'editor-gutter', 'aria-hidden': 'true' });
    this.pre = h('pre', { 'aria-hidden': 'true' });
    this.ta = h('textarea', {
      spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off', autocorrect: 'off',
      'aria-label': opts.label || 'Code editor', wrap: 'off'
    });
    if (opts.readOnly) this.ta.readOnly = true;
    this.el = h('div', { class: 'editor' + (opts.readOnly ? ' readonly' : '') + (opts.class ? ' ' + opts.class : '') },
      this.gutter, h('div', { class: 'editor-area' }, this.pre, this.ta));
    if (opts.minHeight) this.el.style.minHeight = opts.minHeight + 'px';
    if (opts.height) this.el.style.height = opts.height + 'px';
    container.appendChild(this.el);
    this.errorLine = null;
    this.ta.value = opts.value || '';
    this.render();
    this.ta.addEventListener('input', function () { self.errorLine = null; self.render(); self.onChange(self.ta.value); });
    this.ta.addEventListener('scroll', function () { self.syncScroll(); });
    this.ta.addEventListener('keydown', function (e) { self.keydown(e); });
    if (opts.autoGrow) {
      this.autoGrow = true;
      this.el.style.height = 'auto';
    }
  }
  Editor.prototype.render = function () {
    var v = this.ta.value;
    this.pre.innerHTML = highlight(v, this.lang) + '\n';
    var lines = v.split('\n').length;
    var g = '';
    for (var i = 1; i <= lines; i++) g += '<div' + (i === this.errorLine ? ' class="err"' : '') + '>' + i + '</div>';
    this.gutter.innerHTML = g;
    if (this.autoGrow) {
      var hgt = Math.max(5, lines + 1) * 22.4 + 28;
      this.el.style.height = Math.min(hgt, 560) + 'px';
    }
    this.syncScroll();
  };
  Editor.prototype.syncScroll = function () {
    this.pre.scrollTop = this.ta.scrollTop;
    this.pre.scrollLeft = this.ta.scrollLeft;
    this.gutter.scrollTop = this.ta.scrollTop;
  };
  Editor.prototype.insert = function (text) {
    var ta = this.ta;
    ta.focus();
    var ok = false;
    try { ok = document.execCommand('insertText', false, text); } catch (e) { ok = false; }
    if (!ok) {
      ta.setRangeText(text, ta.selectionStart, ta.selectionEnd, 'end');
      ta.dispatchEvent(new Event('input'));
    }
  };
  Editor.prototype.keydown = function (e) {
    var ta = this.ta;
    if (ta.readOnly) return;
    var v = ta.value, s = ta.selectionStart, en = ta.selectionEnd;
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      if (this.onRun) { e.preventDefault(); this.onRun(); }
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      var lineStart = v.lastIndexOf('\n', s - 1) + 1;
      if (s !== en && v.slice(s, en).indexOf('\n') !== -1 || e.shiftKey) {
        // indent/outdent selected lines
        var endLine = v.indexOf('\n', en - 1); if (endLine === -1) endLine = v.length;
        var block = v.slice(lineStart, endLine);
        var changed = block.split('\n').map(function (l) { return e.shiftKey ? l.replace(/^ {1,2}/, '') : '  ' + l; }).join('\n');
        ta.setSelectionRange(lineStart, endLine);
        this.insert(changed);
        ta.setSelectionRange(lineStart, lineStart + changed.length);
      } else this.insert('  ');
      return;
    }
    if (e.key === 'Enter' && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      var ls = v.lastIndexOf('\n', s - 1) + 1;
      var line = v.slice(ls, s);
      var indent = (/^\s*/.exec(line) || [''])[0];
      var before = v[s - 1], after = v[s];
      var opener = before === '{' || before === '[' || before === '(';
      if (opener && (after === '}' || after === ']' || after === ')')) {
        this.insert('\n' + indent + '  \n' + indent);
        var pos = s + 1 + indent.length + 2;
        ta.setSelectionRange(pos, pos);
      } else if (opener) {
        this.insert('\n' + indent + '  ');
      } else this.insert('\n' + indent);
      return;
    }
    var pairs = { '(': ')', '[': ']', '{': '}' };
    if (pairs[e.key] && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      var sel = v.slice(s, en);
      this.insert(e.key + sel + pairs[e.key]);
      ta.setSelectionRange(s + 1, s + 1 + sel.length);
      return;
    }
    if ((e.key === ')' || e.key === ']' || e.key === '}') && v[s] === e.key && s === en) {
      e.preventDefault();
      ta.setSelectionRange(s + 1, s + 1);
      return;
    }
    if (e.key === '}' && s === en) {
      var lsb = v.lastIndexOf('\n', s - 1) + 1;
      var cur = v.slice(lsb, s);
      if (/^\s+$/.test(cur) && cur.length >= 2) {
        e.preventDefault();
        ta.setSelectionRange(s - 2, s);
        this.insert('}');
      }
      return;
    }
    if (e.key === 'Backspace' && s === en && s > 0) {
      var pb = v[s - 1], na = v[s];
      if ((pb === '(' && na === ')') || (pb === '[' && na === ']') || (pb === '{' && na === '}')) {
        e.preventDefault();
        ta.setSelectionRange(s - 1, s + 1);
        this.insert('');
      }
    }
  };
  Editor.prototype.getValue = function () { return this.ta.value; };
  Editor.prototype.setValue = function (v) { this.ta.value = v == null ? '' : v; this.errorLine = null; this.render(); this.onChange(this.ta.value); };
  Editor.prototype.focus = function () { this.ta.focus(); };
  Editor.prototype.markError = function (line) {
    this.errorLine = line || null;
    this.render();
  };

  JSA.highlight = highlight;
  JSA.codeBlock = codeBlock;
  JSA.Editor = Editor;
})();
