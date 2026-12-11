/* =====================================================================
   Content registry + loader
   Lesson files call JSA.lesson({...}), JSA.project({...}) and
   JSA.levelGuide(n, {...}). The loader injects one <script> per file,
   which works from file:// as well as from a web server.
   ===================================================================== */
(function () {
  'use strict';
  var JSA = (window.JSA = window.JSA || {});
  var C = (JSA.CONTENT = { items: {}, guides: {}, failed: [] });

  JSA.lesson = function (o) { if (o && o.id) { o.kind = 'lesson'; C.items[o.id] = o; } };
  JSA.project = function (o) { if (o && o.id) { o.kind = 'project'; C.items[o.id] = o; } };
  JSA.levelGuide = function (n, o) { C.guides[n] = o; };

  function loadScript(src) {
    return new Promise(function (resolve) {
      var s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.onload = function () { resolve(true); };
      s.onerror = function () { resolve(false); };
      document.head.appendChild(s);
    });
  }

  JSA.loadContent = function (onProgress) {
    var all = JSA.syllabus.all();
    var files = all.map(function (x) { return { id: x.id, src: 'content/lessons/' + x.id + '.js' }; });
    JSA.SYLLABUS.forEach(function (lv) { files.push({ id: 'level-' + lv.n, src: 'content/levels/level-' + lv.n + '.js' }); });
    var done = 0;
    return Promise.all(files.map(function (f) {
      return loadScript(f.src).then(function (ok) {
        done++;
        if (!ok) C.failed.push(f.id);
        if (onProgress) onProgress(done, files.length);
      });
    })).then(function () {
      // files that loaded but threw during evaluation won't have registered
      all.forEach(function (x) { if (!C.items[x.id] && C.failed.indexOf(x.id) === -1) C.failed.push(x.id); });
      return C;
    });
  };

  JSA.getItem = function (id) { return C.items[id] || null; };
  JSA.getGuide = function (n) { return C.guides[n] || null; };

  /* All quiz questions of a lesson/project, tagged with their origin */
  JSA.quizPool = function (ids) {
    var out = [];
    ids.forEach(function (id) {
      var it = C.items[id];
      if (!it || !Array.isArray(it.quiz)) return;
      it.quiz.forEach(function (q, i) { out.push(Object.assign({ _lesson: id, _key: id + ':quiz' + i }, q)); });
    });
    return out;
  };
  /* Auto-checkable practice questions (good for tests): predict/mcq/tf/error/fill */
  JSA.practicePool = function (ids, types) {
    var out = [];
    types = types || ['mcq', 'tf', 'predict', 'error', 'fill'];
    ids.forEach(function (id) {
      var it = C.items[id];
      if (!it || !Array.isArray(it.practice)) return;
      it.practice.forEach(function (q) {
        if (types.indexOf(q.type) !== -1) out.push(Object.assign({ _lesson: id, _key: id + ':' + q.id }, q));
      });
    });
    return out;
  };
  JSA.allFlashcards = function (ids) {
    var out = [];
    ids.forEach(function (id) {
      var it = C.items[id];
      if (!it || !Array.isArray(it.flashcards)) return;
      it.flashcards.forEach(function (f, i) { out.push({ key: id + ':' + i, lesson: id, front: f.front, back: f.back }); });
    });
    return out;
  };
})();
