/* =====================================================================
   Interactive questions & assessments
   Types: mcq, tf, fill, predict, error, code, open
   Modes:
     practice — unlimited attempts, hints first, solution unlocked only
                after real effort (2+ attempts and the hints)
     assess   — quizzes/tests: 2 tries per question (hint after the
                first miss), then the answer + explanation is shown
   ===================================================================== */
(function () {
  'use strict';
  var JSA = (window.JSA = window.JSA || {});
  var U = JSA.util;
  var h = U.h;

  var TYPE_LABEL = {
    mcq: ['Multiple choice', 'blue'], tf: ['True or false', 'teal'], fill: ['Fill the blanks', 'orange'],
    predict: ['Predict the output', 'purple'], error: ['Find the bug', 'red'], code: ['Write the code', 'yellow'], open: ['Explain it', 'green']
  };
  var KEYS = 'ABCDEFGH';

  function normCode(s) { return String(s == null ? '' : s).trim().replace(/\s+/g, ' ').replace(/'/g, '"').replace(/;$/, '').trim(); }
  function normOut(s) { return U.normText(s).split('\n').map(function (l) { return l.trim().replace(/\s+/g, ' '); }).join('\n'); }
  function stripQuotes(s) { return s.split('\n').map(function (l) { return l.replace(/^["'`](.*)["'`]$/, '$1'); }).join('\n'); }

  function compareOutput(expected, got) {
    var e = normOut(expected), g = normOut(got);
    if (e === g) return { ok: true };
    if (e.toLowerCase() === g.toLowerCase()) return { ok: true, note: 'Correct! (Careful — in real output capital letters matter.)' };
    if (stripQuotes(e) === stripQuotes(g)) return { ok: true, note: 'Correct! Tip: `console.log` prints text **without** the quotes.' };
    return { ok: false };
  }

  function typePill(q, ctx) {
    var t = TYPE_LABEL[q.type] || ['Question', ''];
    var pills = [h('span', { class: 'pill ' + t[1] }, t[0])];
    if (q.track === 'explorer') pills.push(h('span', { class: 'pill teal' }, '🧭 Explorer practice'));
    if (q.track === 'challenger') pills.push(h('span', { class: 'pill purple' }, '⚡ Challenger practice'));
    if (ctx.isChallenge) pills.push(h('span', { class: 'pill orange' }, '🏔️ Challenge'));
    return pills;
  }

  /* ---------- single question ---------- */
  function render(q, ctx) {
    ctx = ctx || {};
    var mode = ctx.mode || 'practice';
    var S = JSA.store;
    var sid = ctx.sid !== undefined ? ctx.sid : S.currentStudentId();
    var record = sid && ctx.key ? (S.prog(sid).answers[ctx.key] || null) : null;
    var hints = q.hints || (q.hint ? [q.hint] : []);
    var state = { attempts: 0, hintsShown: 0, solved: false, revealed: false, selected: null, done: false };
    if (mode === 'practice' && record) {
      state.solved = record.correct === true;
      state.revealed = !!record.revealed;
      state.attempts = record.attempts || 0;
      state.hintsShown = record.hintsUsed || 0;
    }

    var card = h('div', { class: 'q-card' + (state.solved ? ' correct' : '') });
    var head = h('div', { class: 'q-head' }, ctx.number ? h('span', { class: 'q-num' }, ctx.number) : null, typePill(q, ctx));
    var solvedPill = h('span', { class: 'pill green' + (state.solved ? '' : ' hidden') }, '✓ Solved');
    head.appendChild(h('span', { style: { marginLeft: 'auto' } }, solvedPill));
    card.appendChild(head);
    card.appendChild(h('div', { class: 'q-text prose', html: U.md(q.q) }));
    if (q.code && q.type !== 'fill' && q.type !== 'code') card.appendChild(JSA.codeBlock(q.code, { label: q.type === 'error' ? 'Buggy code' : 'Code' }));

    var body = h('div', { class: 'q-body', style: { marginTop: q.code && q.type !== 'fill' && q.type !== 'code' ? '12px' : 0 } });
    card.appendChild(body);
    var feedback = h('div');
    var hintBox = h('div');
    var actions = h('div', { class: 'q-actions' });
    var solutionBox = h('div');
    card.appendChild(hintBox);
    card.appendChild(feedback);
    card.appendChild(actions);
    card.appendChild(solutionBox);

    var checkBtn = h('button', { class: 'btn btn-primary btn-sm', html: U.icon('check', 15) + ' Check answer' });
    var hintBtn = h('button', { class: 'btn btn-soft btn-sm' });
    var solBtn = h('button', { class: 'btn btn-ghost btn-sm', html: U.icon('eye', 15) + ' Show solution' });
    var retryBtn = h('button', { class: 'btn btn-ghost btn-sm hidden', html: U.icon('reset', 15) + ' Try again' });
    var getAnswer = function () { return null; };
    var setDisabled = function () { };
    var markOptions = null;

    /* ---- inputs per type ---- */
    if (q.type === 'mcq' || q.type === 'error' || (q.type === 'predict' && Array.isArray(q.options))) {
      var opts = h('div', { class: 'options', role: 'radiogroup' });
      var btns = q.options.map(function (o, i) {
        var b = h('button', { class: 'option' + (q.type !== 'mcq' || /[;(){}=]/.test(o) ? ' mono' : ''), role: 'radio', 'aria-checked': 'false' },
          h('span', { class: 'key' }, KEYS[i]), h('span', { class: 'otext', html: q.type === 'predict' ? U.esc(o) : U.inlineMd(o) }));
        b.addEventListener('click', function () {
          if (state.done && mode === 'assess') return;
          if (state.solved && mode === 'practice') return;
          state.selected = i;
          btns.forEach(function (x, j) { x.classList.toggle('selected', j === i); x.setAttribute('aria-checked', j === i ? 'true' : 'false'); x.classList.remove('is-wrong'); });
          if (ctx.instant !== false) check();
        });
        opts.appendChild(b);
        return b;
      });
      body.appendChild(opts);
      getAnswer = function () { return state.selected; };
      setDisabled = function (d) { btns.forEach(function (b) { b.disabled = d; }); };
      markOptions = function (correctIdx, wrongIdx) {
        btns.forEach(function (b, j) {
          b.classList.toggle('is-correct', j === correctIdx);
          b.classList.toggle('is-wrong', j === wrongIdx);
        });
      };
      if (state.solved && record) { markOptions(q.answer, -1); setDisabled(true); }
    } else if (q.type === 'tf') {
      var tfOpts = h('div', { class: 'options', style: { gridTemplateColumns: '1fr 1fr' } });
      var tfBtns = [true, false].map(function (val, i) {
        var b = h('button', { class: 'option' }, h('span', { class: 'key' }, val ? 'T' : 'F'), h('span', { class: 'otext' }, val ? 'True' : 'False'));
        b.addEventListener('click', function () {
          if ((state.done && mode === 'assess') || (state.solved && mode === 'practice')) return;
          state.selected = val;
          tfBtns.forEach(function (x, j) { x.classList.toggle('selected', j === i); x.classList.remove('is-wrong'); });
          if (ctx.instant !== false) check();
        });
        tfOpts.appendChild(b);
        return b;
      });
      body.appendChild(tfOpts);
      getAnswer = function () { return state.selected; };
      setDisabled = function (d) { tfBtns.forEach(function (b) { b.disabled = d; }); };
      markOptions = function (correctVal, wrongVal) {
        tfBtns.forEach(function (b, j) {
          var v = j === 0;
          b.classList.toggle('is-correct', v === correctVal);
          b.classList.toggle('is-wrong', v === wrongVal);
        });
      };
      if (state.solved) { markOptions(q.answer, null); setDisabled(true); }
    } else if (q.type === 'fill') {
      var parts = String(q.code || '').split('___');
      var inputs = [];
      var fc = h('div', { class: 'fill-code' });
      parts.forEach(function (p, i) {
        var span = h('span');
        span.innerHTML = JSA.highlight(p, 'js');
        fc.appendChild(span);
        if (i < parts.length - 1) {
          var inp = h('input', { class: 'blank-input', 'aria-label': 'Blank ' + (i + 1), spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off' });
          var longest = ((q.blanks && q.blanks[i]) || ['']).reduce(function (m, s) { return Math.max(m, s.length); }, 4);
          inp.style.width = Math.max(6, longest + 3) + 'ch';
          inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); check(); } });
          inputs.push(inp);
          fc.appendChild(inp);
        }
      });
      body.appendChild(fc);
      if (record && Array.isArray(record.answer)) inputs.forEach(function (inp, i) { inp.value = record.answer[i] || ''; if (state.solved) inp.classList.add('ok'); });
      getAnswer = function () { return inputs.map(function (i) { return i.value; }); };
      setDisabled = function (d) { inputs.forEach(function (i) { i.disabled = d; }); };
    } else if (q.type === 'predict') {
      var ta = h('textarea', { class: 'textarea mono', rows: 3, placeholder: 'Type exactly what the console will show…', spellcheck: 'false' });
      if (record && typeof record.answer === 'string') ta.value = record.answer;
      body.appendChild(h('div', { class: 'field' }, h('label', null, 'Your prediction'), ta));
      getAnswer = function () { return ta.value; };
      setDisabled = function (d) { ta.disabled = d; };
    } else if (q.type === 'code') {
      var edWrap = h('div');
      body.appendChild(edWrap);
      var startCode = record && typeof record.answer === 'string' ? record.answer : (q.starter || '');
      var runConsole;
      var previewWrap = q.html ? h('div', { class: 'preview-wrap' }, h('span', { class: 'preview-label' }, 'PAGE')) : null;
      var ed = new JSA.Editor(edWrap, { value: startCode, lang: 'js', autoGrow: true, onRun: function () { runIt(); }, label: 'Your code' });
      var runBtn = h('button', { class: 'btn btn-sm', html: U.icon('play', 14) + ' Run' });
      var resetBtn = h('button', { class: 'btn btn-sm btn-ghost', html: U.icon('reset', 14) + ' Start over' });
      body.appendChild(h('div', { class: 'runner-bar mt-1' }, runBtn, resetBtn, h('span', { class: 'faint tiny' }, 'Ctrl/⌘ + Enter runs your code')));
      var outWrap = h('div', { class: (previewWrap ? 'runner-split ' : '') + 'mt-1' });
      body.appendChild(outWrap);
      if (previewWrap) outWrap.appendChild(previewWrap);
      runConsole = new JSA.ui.ConsoleView(outWrap, { maxHeight: 240, onErrorLine: function (l) { ed.markError(l); } });
      var sb = new JSA.Sandbox({
        container: previewWrap, hidden: !previewWrap,
        onLog: function (l) { runConsole.log(l); }, onTable: function (t) { runConsole.table(t); },
        onClear: function () { runConsole.clear(false); }, onError: function (e) { runConsole.error(e); },
        onDone: function () { if (!runConsole.count) runConsole.system('(Nothing was printed.)'); }
      });
      var runIt = function () {
        runConsole.clear(false); ed.markError(null);
        sb.run({ html: q.html || '', css: q.css || '', js: ed.getValue() });
        state.ran = true;
        if (sid) S.countRun(sid);
      };
      runBtn.addEventListener('click', runIt);
      resetBtn.addEventListener('click', function () { ed.setValue(q.starter || ''); runConsole.clear(true); });
      if (previewWrap) setTimeout(function () { sb.run({ html: q.html || '', css: q.css || '', js: '' }); }, 30);
      getAnswer = function () { return ed.getValue(); };
      setDisabled = function () { };
      if (!q.check) checkBtn.innerHTML = U.icon('check', 15) + ' I\'m done — compare';
    } else if (q.type === 'open') {
      var ota = h('textarea', { class: 'textarea', rows: 4, placeholder: 'Write your answer in your own words…' });
      if (record && typeof record.answer === 'string') ota.value = record.answer;
      body.appendChild(ota);
      getAnswer = function () { return ota.value; };
      setDisabled = function (d) { ota.disabled = d; };
      checkBtn.innerHTML = U.icon('send', 15) + ' Submit answer';
    }

    /* ---- hints ---- */
    function renderHints() {
      U.clear(hintBox);
      for (var i = 0; i < Math.min(state.hintsShown, hints.length); i++) {
        hintBox.appendChild(h('div', { class: 'feedback hint' }, h('h5', null, '💡 Hint ' + (i + 1) + (hints.length > 1 ? ' of ' + hints.length : '')), h('div', { html: U.md(hints[i]) })));
      }
      var left = hints.length - state.hintsShown;
      hintBtn.innerHTML = U.icon('bulb', 15) + (left > 0 ? ' Hint (' + left + ' left)' : ' No more hints');
      hintBtn.disabled = left <= 0;
      hintBtn.classList.toggle('hidden', !hints.length || state.solved || (mode === 'assess' && state.done));
    }
    function showHint() {
      if (state.hintsShown < hints.length) {
        state.hintsShown++;
        if (sid && ctx.key && mode === 'practice') S.noteHint(sid, ctx.key, state.hintsShown);
        renderHints();
        updateButtons();
      }
    }
    hintBtn.addEventListener('click', showHint);

    function canReveal() {
      if (ctx.teacherView) return true;
      if (state.solved || state.revealed) return true;
      if (q.type === 'open') return false;
      if (q.type === 'code' && !q.check) return !!state.ran || state.attempts > 0;
      return (state.attempts >= 2 && state.hintsShown >= hints.length) || state.attempts >= 3;
    }
    function updateButtons() {
      solBtn.classList.toggle('hidden', mode === 'assess' || !canReveal() || !!solutionBox.firstChild);
      if (!canReveal() && mode === 'practice' && !state.solved && q.type !== 'open') {
        solBtn.title = 'Try at least twice and use the hints first — you can do it!';
      }
      checkBtn.classList.toggle('hidden', (state.solved && mode === 'practice' && q.type !== 'code') || (mode === 'assess' && state.done));
      retryBtn.classList.toggle('hidden', !(mode === 'practice' && (state.solved || state.revealed) && q.type !== 'open'));
    }

    function showSolution(fromReveal) {
      U.clear(solutionBox);
      var box = h('div', { class: 'feedback info' }, h('h5', null, state.solved ? '🎉 Why this works' : '📘 Solution'), h('div', { class: 'prose', html: U.md(q.solution || '') }));
      if (q.type === 'mcq' || q.type === 'error' || (q.type === 'predict' && Array.isArray(q.options))) {
        box.insertBefore(h('p', null, h('strong', null, 'Answer: '), h('span', { html: U.inlineMd(KEYS[q.answer] + ') ' + q.options[q.answer]) })), box.children[1]);
      } else if (q.type === 'tf') {
        box.insertBefore(h('p', null, h('strong', null, 'Answer: ' + (q.answer ? 'True' : 'False'))), box.children[1]);
      } else if (q.type === 'fill') {
        box.insertBefore(h('p', null, h('strong', null, 'Blanks: '), q.blanks.map(function (b, i) { return h('code', { style: { marginRight: '6px' } }, (i + 1) + ': ' + b[0]); })), box.children[1]);
      } else if (q.type === 'predict') {
        box.insertBefore(h('div', { class: 'output-box mb-1' }, q.answer), box.children[1]);
      }
      if (q.solutionCode) box.appendChild(h('div', { class: 'mt-1' }, JSA.codeBlock(q.solutionCode, { label: q.type === 'error' ? 'Fixed code' : 'Solution code' })));
      solutionBox.appendChild(box);
      if (fromReveal && !state.solved && sid && ctx.key && mode === 'practice') {
        state.revealed = true;
        S.markRevealed(sid, ctx.key);
      }
      updateButtons();
    }
    solBtn.addEventListener('click', function () {
      if (!canReveal()) {
        U.clear(feedback);
        feedback.appendChild(h('div', { class: 'feedback hint' }, 'Have another go first! Use the hints — the solution unlocks after a couple of tries. 💪'));
        return;
      }
      showSolution(true);
    });

    retryBtn.addEventListener('click', function () {
      state.solved = false; state.revealed = false; state.attempts = 0; state.selected = null; state.hintsShown = 0;
      card.classList.remove('correct', 'wrong');
      solvedPill.classList.add('hidden');
      U.clear(feedback); U.clear(solutionBox);
      setDisabled(false);
      if (markOptions) markOptions(-99, -99);
      card.querySelectorAll('.option').forEach(function (b) { b.classList.remove('selected', 'is-correct', 'is-wrong'); });
      card.querySelectorAll('.blank-input').forEach(function (b) { b.classList.remove('ok', 'bad'); });
      renderHints(); updateButtons();
    });

    /* ---- checking ---- */
    function result(ok, msg, extra) {
      U.clear(feedback);
      state.attempts++;
      card.classList.toggle('correct', ok);
      card.classList.toggle('wrong', !ok);
      var answer = getAnswer();
      if (ok) {
        state.solved = true;
        solvedPill.classList.remove('hidden');
        feedback.appendChild(h('div', { class: 'feedback ok' }, h('h5', null, pick(['🎉 Correct!', '✅ Spot on!', '🌟 Brilliant!', '👏 Nailed it!'])), msg ? h('div', { html: U.md(msg) }) : null));
        setDisabled(q.type !== 'code');
      } else {
        var giveHint = mode === 'practice' ? state.hintsShown < hints.length : (state.attempts === 1 && hints.length);
        feedback.appendChild(h('div', { class: 'feedback bad' }, h('h5', null, state.attempts > 1 ? 'Not yet — keep going!' : 'Not quite!'), msg ? h('div', { html: U.md(msg) }) : null, extra || null,
          giveHint ? h('div', { class: 'small mt-1' }, 'Here is a hint to help you think 👇') : null));
        if (giveHint) { if (mode === 'assess') { state.hintsShown = 1; renderHints(); } else showHint(); }
      }
      if (sid && ctx.key && mode === 'practice' && !ctx.noRecord) {
        S.recordAnswer(sid, ctx.key, { correct: ok, answer: serialize(answer), type: q.type, lessonId: ctx.lessonId, track: q.track || 'core', hintsUsed: state.hintsShown, isChallenge: ctx.isChallenge, isHomework: ctx.isHomework });
      }
      if (mode === 'assess') {
        if (ok || state.attempts >= 2) {
          state.done = true;
          setDisabled(true);
          if (!ok) {
            U.clear(feedback);
            feedback.appendChild(h('div', { class: 'feedback bad' }, h('h5', null, 'The correct answer is shown below'), msg ? h('div', { html: U.md(msg) }) : null));
          }
          if (markOptions) markOptions(q.type === 'tf' ? q.answer : q.answer, ok ? -1 : (q.type === 'tf' ? (answer === true ? true : false) : answer));
          showSolution(false);
          var score = ok ? (state.attempts === 1 ? 1 : 0.5) : 0;
          if (ctx.onResult) ctx.onResult(score, { attempts: state.attempts, answer: answer });
        }
      } else if (ok) {
        showSolution(false);
        if (ctx.onResult) ctx.onResult(1, { attempts: state.attempts });
      }
      updateButtons();
    }
    function serialize(a) { if (typeof a === 'string' && a.length > 6000) return a.slice(0, 6000); return a; }
    function pick(a) { return a[Math.floor(Math.random() * a.length)]; }

    function check() {
      var a = getAnswer();
      if (q.type === 'mcq' || q.type === 'error' || (q.type === 'predict' && Array.isArray(q.options))) {
        if (a === null || a === undefined) { nudge('Pick an answer first.'); return; }
        var ok = a === q.answer;
        if (!ok && markOptions && mode === 'practice') markOptions(-1, a);
        if (ok && markOptions) markOptions(q.answer, -1);
        result(ok);
      } else if (q.type === 'tf') {
        if (a === null) { nudge('Choose True or False.'); return; }
        var ok2 = a === q.answer;
        if (markOptions && mode === 'practice') markOptions(ok2 ? q.answer : null, ok2 ? null : a);
        result(ok2);
      } else if (q.type === 'fill') {
        if (a.some(function (x) { return !x.trim(); })) { nudge('Fill in every blank first.'); return; }
        var inputsEls = body.querySelectorAll('.blank-input');
        var allOk = true;
        a.forEach(function (val, i) {
          var acc = (q.blanks[i] || []).map(normCode);
          var good = acc.indexOf(normCode(val)) !== -1;
          inputsEls[i].classList.toggle('ok', good);
          inputsEls[i].classList.toggle('bad', !good);
          if (!good) allOk = false;
        });
        result(allOk, allOk ? null : 'Green blanks are right; check the red ones.');
      } else if (q.type === 'predict') {
        if (!String(a).trim()) { nudge('Type your prediction first.'); return; }
        var cmp = compareOutput(q.answer, a);
        result(cmp.ok, cmp.note || null);
      } else if (q.type === 'code') {
        if (!q.check) {
          if (!state.ran) { nudge('Run your code at least once first, then compare.'); return; }
          state.attempts++;
          showSolution(false);
          U.clear(feedback);
          var mark = h('div', { class: 'feedback info' }, h('h5', null, 'Compare your code with the solution below'),
            h('p', null, 'Does yours do the same job? (It doesn\'t have to look identical!)'),
            h('div', { class: 'btn-row' },
              h('button', { class: 'btn btn-success btn-sm', onClick: function () { selfMark(true); } }, '✓ Mine works the same way'),
              h('button', { class: 'btn btn-soft btn-sm', onClick: function () { selfMark(false); } }, 'Mine was different — I\'ll fix it')));
          feedback.appendChild(mark);
          return;
        }
        checkBtn.disabled = true;
        checkBtn.innerHTML = '<span class="spinner" style="width:14px;height:14px;border-width:2px;margin:0"></span> Checking…';
        JSA.runHeadless({ html: q.html || '', css: q.css || '', js: String(a), tests: q.check.tests || '' }, { settle: q.check.wait || 0 }).then(function (res) {
          checkBtn.disabled = false;
          checkBtn.innerHTML = U.icon('check', 15) + ' Check answer';
          if (res.errors.length) {
            var fe = res.errors[0];
            result(false, '🐞 **' + fe.title + (fe.line ? ' (line ' + fe.line + ')' : '') + '** — ' + fe.explain + '\n💡 ' + fe.tip);
            return;
          }
          var cmp2 = compareOutput(q.check.output, res.text);
          if (cmp2.ok) result(true, cmp2.note || 'Your code produced exactly the right output.');
          else {
            var diff = h('div', { class: 'diff' },
              h('div', null, h('div', { class: 'lbl' }, 'EXPECTED OUTPUT'), h('div', { class: 'output-box' }, q.check.output)),
              h('div', null, h('div', { class: 'lbl' }, 'YOUR OUTPUT'), h('div', { class: 'output-box', style: { color: '#ffb0b0' } }, res.text || '(nothing printed)')));
            result(false, 'Your code ran, but the output is different.', diff);
          }
        });
      } else if (q.type === 'open') {
        if (String(a).trim().length < 5) { nudge('Write a little more — explain it in your own words.'); return; }
        state.attempts++;
        if (sid && ctx.key) S.recordAnswer(sid, ctx.key, { correct: null, answer: a, type: 'open', lessonId: ctx.lessonId, track: q.track || 'core', isHomework: ctx.isHomework });
        showSolution(false);
        U.clear(feedback);
        feedback.appendChild(h('div', { class: 'feedback info' }, h('h5', null, 'Answer saved ✍️'),
          h('p', null, 'Compare it with the model answer below. Did you include the key ideas?'),
          h('div', { class: 'btn-row' },
            h('button', { class: 'btn btn-success btn-sm', onClick: function () { selfMark(true); } }, '✓ I got the key ideas'),
            h('button', { class: 'btn btn-soft btn-sm', onClick: function () { selfMark(false); } }, 'I missed something'))));
        if (ctx.onResult) ctx.onResult(null, { answer: a });
      }
    }
    function selfMark(ok) {
      U.clear(feedback);
      if (sid && ctx.key && !ctx.noRecord) S.selfMark(sid, ctx.key, ok, { answer: serialize(getAnswer()), type: q.type, lessonId: ctx.lessonId, track: q.track || 'core', isChallenge: ctx.isChallenge, isHomework: ctx.isHomework });
      if (ok) {
        state.solved = true;
        solvedPill.classList.remove('hidden');
        card.classList.add('correct');
        feedback.appendChild(h('div', { class: 'feedback ok' }, h('h5', null, '🎉 Great work!'), h('div', null, 'Marked as done.')));
      } else {
        feedback.appendChild(h('div', { class: 'feedback hint' }, h('h5', null, 'That\'s how learning works! 🌱'), h('div', null, 'Look at the solution, then try writing it again yourself without peeking.')));
      }
      if (ctx.onResult) ctx.onResult(ok ? 1 : 0, {});
      updateButtons();
    }
    function nudge(text) { U.clear(feedback); feedback.appendChild(h('div', { class: 'feedback hint' }, text)); }

    checkBtn.addEventListener('click', check);
    actions.appendChild(checkBtn);
    if (hints.length) actions.appendChild(hintBtn);
    if (mode === 'practice') { actions.appendChild(solBtn); actions.appendChild(retryBtn); }
    if (q.type === 'mcq' || q.type === 'tf' || q.type === 'error' || (q.type === 'predict' && Array.isArray(q.options))) {
      if (ctx.instant !== false) checkBtn.classList.add('hidden-check');
    }
    renderHints();
    updateButtons();
    // instant-answer types don't need a Check button
    if (checkBtn.classList.contains('hidden-check')) checkBtn.style.display = 'none';
    if (state.solved && mode === 'practice') showSolution(false);
    if (ctx.teacherView && !state.solved) {
      var tBtn = h('button', { class: 'btn btn-sm btn-soft', html: '🎓 Show answer (teacher)' });
      tBtn.addEventListener('click', function () { showSolution(false); tBtn.remove(); });
      actions.appendChild(tBtn);
    }
    if (record && record.pending && q.type === 'open') {
      feedback.appendChild(h('div', { class: 'feedback info' }, 'You submitted an answer. Your teacher can review it.'));
    }
    return card;
  }

  /* ---------- quiz MCQ → question shape ---------- */
  function fromQuiz(qz) {
    return { type: 'mcq', q: qz.q, code: qz.code, options: qz.options, answer: qz.answer, hints: qz.hint ? [qz.hint] : [], solution: qz.explain || '', _key: qz._key, _lesson: qz._lesson };
  }

  /* ---------- sequential assessment (quiz / test) ---------- */
  /* opts: { title, onFinish(scorePct, details), retryLabel, sid } */
  function runAssessment(container, items, opts) {
    opts = opts || {};
    var idx = 0;
    var scores = [];
    var details = [];
    var wrap = h('div', { class: 'stack' });
    container.appendChild(wrap);

    function renderStep() {
      U.clear(wrap);
      if (idx >= items.length) return finish();
      var pct = U.pct(idx, items.length);
      wrap.appendChild(h('div', { class: 'row' },
        h('span', { class: 'pill' }, 'Question ' + (idx + 1) + ' of ' + items.length),
        h('div', { class: 'grow' }, JSA.ui.bar(pct, 'thin')),
        h('span', { class: 'faint tiny' }, Math.round(scores.reduce(function (a, b) { return a + b; }, 0) * 10) / 10 + ' pts')));
      var q = items[idx];
      var nextBtn = h('button', { class: 'btn btn-primary hidden', html: (idx === items.length - 1 ? 'See results ' : 'Next question ') + U.icon('arrowRight', 16) });
      var card = render(q, {
        mode: 'assess', number: 'Q' + (idx + 1), sid: null,
        onResult: function (score, info) {
          scores[idx] = score;
          details[idx] = { key: q._key, lesson: q._lesson, score: score, answer: info && info.answer };
          nextBtn.classList.remove('hidden');
          nextBtn.focus();
        }
      });
      wrap.appendChild(card);
      wrap.appendChild(h('div', { class: 'row', style: { justifyContent: 'flex-end' } }, nextBtn));
      nextBtn.addEventListener('click', function () { idx++; renderStep(); });
    }

    function finish() {
      var total = scores.reduce(function (a, b) { return a + (b || 0); }, 0);
      var pct = Math.round((total / items.length) * 100);
      var msg = pct === 100 ? ['🏆', 'Perfect score!', 'Every single one right. Amazing work!'] :
        pct >= 80 ? ['🌟', 'Excellent!', 'You really understand this. Keep it up!'] :
          pct >= 60 ? ['👍', 'Good effort!', 'You know the main ideas. Review the ones you missed, then try again.'] :
            ['🌱', 'Keep practising!', 'This topic needs a bit more practice. Re-read the lesson and try again — you will improve!'];
      U.clear(wrap);
      var res = h('div', { class: 'card center', style: { padding: '32px' } },
        h('div', { style: { fontSize: '3rem' } }, msg[0]),
        h('h2', null, msg[1]),
        h('div', { class: 'row', style: { justifyContent: 'center', margin: '14px 0' } }, JSA.ui.ring(pct, 120, 12, pct + '%', Math.round(total * 10) / 10 + ' / ' + items.length)),
        h('p', { class: 'muted' }, msg[2]),
        h('p', { class: 'faint small' }, 'Scoring: right first time = 1 point, right on the second try = ½ point.'),
        h('div', { class: 'btn-row', style: { justifyContent: 'center' } },
          h('button', { class: 'btn', onClick: function () { idx = 0; scores = []; details = []; renderStep(); } }, U.iconEl('refresh', 16), opts.retryLabel || 'Try again'),
          opts.afterActions || null));
      wrap.appendChild(res);
      var wrongList = details.map(function (d, i) { return d && d.score < 1 ? i : -1; }).filter(function (i) { return i >= 0; });
      if (opts.onFinish) opts.onFinish(pct, { wrong: wrongList, details: details });
    }
    renderStep();
    return wrap;
  }

  JSA.Q = { render: render, fromQuiz: fromQuiz, runAssessment: runAssessment, compareOutput: compareOutput, TYPE_LABEL: TYPE_LABEL };
})();
