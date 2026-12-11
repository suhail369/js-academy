/* =====================================================================
   Secure code sandbox
   ---------------------------------------------------------------------
   Student code NEVER runs in the app's own page. Each run builds a fresh
   <iframe sandbox="allow-scripts allow-modals allow-forms"> WITHOUT
   allow-same-origin, so the code gets an opaque origin: it cannot read
   the Academy's localStorage, cookies or DOM. It talks to the app only by
   postMessage (console output, errors, storage), and every message is
   checked for the right source window and a one-time token.

   Extras:
     • loop protection — loops are instrumented to stop after ~2.5 s
     • friendly, kid-readable error explanations with line numbers
     • a localStorage shim so storage lessons work (saved per student)
   ===================================================================== */
(function () {
  'use strict';
  var JSA = (window.JSA = window.JSA || {});
  var U = JSA.util;

  /* ---------- loop protection ---------- */
  var REGEX_KW = { 'return': 1, 'typeof': 1, 'case': 1, 'do': 1, 'else': 1, 'in': 1, 'of': 1, 'new': 1, 'delete': 1, 'void': 1, 'throw': 1, 'instanceof': 1, 'yield': 1, 'await': 1 };
  function buildMask(code) {
    var n = code.length;
    var mask = new Uint8Array(n);
    var i = 0;
    var prev = '';
    function fill(a, b) { for (var x = a; x < b && x < n; x++) mask[x] = 1; }
    while (i < n) {
      var c = code[i], c2 = code[i + 1];
      if (c === '/' && c2 === '/') { var e = code.indexOf('\n', i); if (e < 0) e = n; fill(i, e); i = e; continue; }
      if (c === '/' && c2 === '*') { var e2 = code.indexOf('*/', i + 2); e2 = e2 < 0 ? n : e2 + 2; fill(i, e2); i = e2; continue; }
      if (c === '"' || c === "'") {
        var j = i + 1;
        while (j < n && code[j] !== c && code[j] !== '\n') { if (code[j] === '\\') j++; j++; }
        j = Math.min(n, j + 1); fill(i, j); i = j; prev = 'v'; continue;
      }
      if (c === '`') {
        var k = i + 1, depth = 0;
        while (k < n) {
          if (code[k] === '\\') { k += 2; continue; }
          if (code[k] === '`' && depth === 0) break;
          if (code[k] === '$' && code[k + 1] === '{') { depth++; k += 2; continue; }
          if (code[k] === '}' && depth > 0) depth--;
          k++;
        }
        k = Math.min(n, k + 1); fill(i, k); i = k; prev = 'v'; continue;
      }
      if (c === '/' && (prev === '' || prev === 'kw' || '(,=:[!&|?{};+-*%<>~^'.indexOf(prev) !== -1)) {
        var r = i + 1, inClass = false, ok = false;
        while (r < n && code[r] !== '\n') {
          if (code[r] === '\\') { r += 2; continue; }
          if (code[r] === '[') inClass = true;
          else if (code[r] === ']') inClass = false;
          else if (code[r] === '/' && !inClass) { ok = true; break; }
          r++;
        }
        if (ok) { r++; while (r < n && /[a-z]/i.test(code[r])) r++; fill(i, r); i = r; prev = 'v'; continue; }
      }
      if (/[A-Za-z_$]/.test(c)) {
        var w = /^[A-Za-z0-9_$]+/.exec(code.slice(i, i + 40))[0];
        prev = REGEX_KW[w] ? 'kw' : 'v';
        i += w.length; continue;
      }
      if (/[0-9]/.test(c)) { prev = 'v'; i++; continue; }
      if (!/\s/.test(c)) prev = c;
      i++;
    }
    return mask;
  }
  function loopProtect(code) {
    try {
      var mask = buildMask(code);
      var n = code.length;
      var inserts = [];
      var re = /\b(for|while|do)\b/g;
      var m;
      var skip = function (p) { while (p < n && (/\s/.test(code[p]) || mask[p])) p++; return p; };
      while ((m = re.exec(code))) {
        var idx = m.index;
        if (mask[idx]) continue;
        var b = idx - 1;
        while (b >= 0 && /\s/.test(code[b])) b--;
        if (b >= 0 && code[b] === '.') continue;
        var pos = skip(idx + m[1].length);
        if (m[1] === 'do') {
          if (code[pos] === '{') inserts.push(pos + 1);
          continue;
        }
        if (m[1] === 'for' && code.slice(pos, pos + 5) === 'await') pos = skip(pos + 5);
        if (code[pos] !== '(') continue;
        var depth = 0, q = pos;
        for (; q < n; q++) {
          if (mask[q]) continue;
          if (code[q] === '(') depth++;
          else if (code[q] === ')') { depth--; if (depth === 0) break; }
        }
        if (q >= n) continue;
        var after = skip(q + 1);
        if (code[after] === '{') inserts.push(after + 1);
      }
      inserts.sort(function (a, z) { return z - a; });
      inserts.forEach(function (p) { code = code.slice(0, p) + '__jsaLoop();' + code.slice(p); });
      return code;
    } catch (e) {
      return code;
    }
  }

  /* ---------- friendly errors ---------- */
  function friendlyError(raw) {
    var msg = String(raw || '').replace(/^Uncaught\s+/, '');
    var m;
    var R = function (title, explain, tip) { return { title: title, explain: explain, tip: tip, raw: msg }; };
    if (/JSA_LOOP/.test(msg)) return R('Your loop never stopped 🔁', 'A loop kept running for so long that we stopped it to keep the page from freezing. This is called an **infinite loop**.', 'Check the loop condition. Does the counter actually change (e.g. `i++`)? Will the condition ever become false?');
    if ((m = /ReferenceError: (\S+) is not defined/.exec(msg))) return R('JavaScript doesn\'t know “' + m[1] + '”', 'You used the name `' + m[1] + '`, but nothing with that exact name exists.', 'Check the spelling and capital letters. Did you create it first with `let`, `const` or `function`?');
    if ((m = /Cannot access '([^']+)' before initialization/.exec(msg))) return R('Used “' + m[1] + '” too early', 'You used `' + m[1] + '` on a line **above** where it is created.', 'Move the `let`/`const` line for `' + m[1] + '` higher up, before you use it.');
    if (/Assignment to constant variable/.test(msg)) return R('You tried to change a const', 'A `const` box can never get a new value.', 'If the value needs to change, create it with `let` instead of `const`.');
    if ((m = /Identifier '([^']+)' has already been declared/.exec(msg))) return R('“' + m[1] + '” was created twice', 'You used `let`, `const` or `function` to create `' + m[1] + '` more than once.', 'Create it once. To change it later, just write `' + m[1] + ' = newValue;` (no `let`).');
    if ((m = /TypeError: (.+) is not a function/.exec(msg))) return R('That is not a function', '`' + m[1] + '` was used with brackets `()` like a function, but it is not one.', 'Check the spelling of the function or method name (e.g. `console.log`, `toUpperCase`). Is it really a function?');
    if ((m = /Cannot (read|set) propert(?:y|ies) of (null|undefined)(?: \((?:reading|setting) '([^']+)'\))?/.exec(msg))) {
      var what = m[3] ? '`.' + m[3] + '`' : 'a property';
      if (m[2] === 'null') return R('Something is null', 'You tried to ' + (m[1] === 'read' ? 'read' : 'change') + ' ' + what + ' on something that is `null` (empty).', 'If you used `getElementById` or `querySelector`, check the id/selector matches your HTML exactly — it returns `null` when nothing is found.');
      return R('Something is undefined', 'You tried to ' + (m[1] === 'read' ? 'read' : 'change') + ' ' + what + ' on something that is `undefined`.', 'Check the thing before the dot really exists. Is an array index too big? Is a property name misspelled?');
    }
    if (/Unexpected end of input/.test(msg)) return R('The code ended too early', 'JavaScript reached the end but something was still open.', 'Count your brackets: every `{` needs a `}`, every `(` needs a `)`, every quote needs a matching quote.');
    if (/missing \) after argument list/.test(msg)) return R('A bracket or comma is missing', 'Inside some `( )` brackets, JavaScript got confused.', 'Check for a missing `)`, a missing comma between values, or a missing `+` between text and a variable.');
    if (/Invalid or unexpected token/.test(msg)) return R('A strange character or broken quote', 'There is a character JavaScript cannot understand, often a quote that never closes.', 'Check that every text value starts and ends with the same kind of quote, e.g. `"hello"`.');
    if ((m = /Unexpected (token|identifier|string|number)\s*'?([^']*)'?/.exec(msg))) return R('Something is out of place', 'JavaScript did not expect ' + (m[2] ? '`' + m[2] + '`' : 'that ' + m[1]) + ' there.', 'Look at the line (and the line above) for a missing bracket, comma, operator or quote.');
    if (/Invalid left-hand side in assignment/.test(msg)) return R('Can\'t put a value there', 'The left side of `=` must be a variable or property.', 'Did you mean `===` to compare? A single `=` means "put into".');
    if (/Maximum call stack size exceeded/.test(msg)) return R('A function kept calling itself', 'A function called itself again and again forever (or two functions kept calling each other).', 'Make sure the function has a stopping point, and that you aren\'t calling it inside itself by accident.');
    if (/is not iterable/.test(msg)) return R('That can\'t be looped over', 'You used something in `for...of` or spread `...` that is not a list.', 'Check it is an array or string, not `undefined` or an object.');
    if (/JSON\.parse|Unexpected token .* in JSON|is not valid JSON|JSON at position/.test(msg)) return R('That isn\'t valid JSON', 'The text given to `JSON.parse` isn\'t in correct JSON format.', 'JSON needs double quotes around keys and strings, and no trailing commas.');
    if (/Failed to fetch|NetworkError|Load failed/.test(msg)) return R('Couldn\'t reach the internet', 'The request to the web address failed.', 'Check your internet connection and that the web address (URL) is typed correctly.');
    if (/localStorage|sessionStorage/.test(msg)) return R('Storage problem', 'Saving data in the browser didn\'t work here.', 'Check the key and value. Values must be text — use `JSON.stringify` for arrays and objects.');
    if (/^SyntaxError/.test(msg)) return R('Grammar mistake in the code', 'JavaScript could not understand how the code is written.', 'Look closely at the highlighted line for typos, missing brackets or quotes.');
    if (/^TypeError/.test(msg)) return R('Wrong type of value', 'A value was used in a way its type doesn\'t allow.', 'Use `console.log(typeof value)` to see what type it really is.');
    if (/^RangeError/.test(msg)) return R('A number is out of range', 'A value was too big, too small or not allowed here.', 'Check the numbers you pass in (e.g. array lengths, `toFixed` digits).');
    return R('Something went wrong', 'The code stopped with an error.', 'Read the message below, check the line number, and test a small piece at a time.');
  }

  /* ---------- bridge script (runs INSIDE the iframe) ---------- */
  function bridgeSource(token, storageJSON) {
    return '(function(){\n' +
      'var TOKEN=' + JSON.stringify(token) + ';\n' +
      'var fmt=(' + JSA.format.factorySource + ')();\n' +
      'var P=window.parent;\n' +
      'function send(t,p){try{P.postMessage({__jsa:TOKEN,type:t,payload:p},"*");}catch(e){}}\n' +
      'var count=0,LIMIT=1500;\n' +
      'function out(level,args){count++;if(count>LIMIT){if(count===LIMIT+1)send("log",{level:"warn",text:"Too many console messages — only the first "+LIMIT+" are shown."});return;}var text;try{text=fmt.formatArgs(args);}catch(e){text=String(args[0]);}send("log",{level:level,text:text});}\n' +
      '["log","info","warn","error","debug"].forEach(function(k){console[k]=function(){out(k==="debug"?"log":k,Array.prototype.slice.call(arguments));};});\n' +
      'console.table=function(d){try{var rows=[],cols=[];var keys=Object.keys(d||{});keys.forEach(function(k){var v=d[k];var r={"(index)":k};if(v&&typeof v==="object"){Object.keys(v).forEach(function(c){if(cols.indexOf(c)<0)cols.push(c);r[c]=fmt.inspect(v[c]);});}else{if(cols.indexOf("Value")<0)cols.push("Value");r.Value=fmt.inspect(v);}rows.push(r);});send("table",{cols:["(index)"].concat(cols),rows:rows});}catch(e){out("log",[d]);}};\n' +
      'console.clear=function(){send("clear",{});};\n' +
      'window.addEventListener("error",function(e){var er=e.error;send("error",{message:(er&&er.name&&er.message!==undefined&&String(e.message).indexOf(er.name)===-1)?er.name+": "+er.message:(e.message||String(er)),line:e.lineno||0,col:e.colno||0});});\n' +
      'window.addEventListener("unhandledrejection",function(e){var r=e.reason;send("error",{message:(r&&r.message!==undefined)?(r.name||"Error")+": "+r.message:"Uncaught (in promise) "+fmt.inspect(r),line:0,promise:true});});\n' +
      'var active=false,taskStart=0,iters=0;\n' +
      'window.__jsaLoop=function(){if(!active){active=true;taskStart=Date.now();iters=0;Promise.resolve().then(function(){active=false;});}if((++iters&1023)===0&&Date.now()-taskStart>2500){throw new RangeError("JSA_LOOP: this loop ran for too long and was stopped");}};\n' +
      'function mk(init,persist){var s=init||{};var api={getItem:function(k){k=String(k);return Object.prototype.hasOwnProperty.call(s,k)?s[k]:null;},setItem:function(k,v){s[String(k)]=String(v);persist&&send("storage",s);},removeItem:function(k){delete s[String(k)];persist&&send("storage",s);},clear:function(){s={};persist&&send("storage",s);},key:function(i){var ks=Object.keys(s);return i<ks.length?ks[i]:null;}};Object.defineProperty(api,"length",{get:function(){return Object.keys(s).length;}});return api;}\n' +
      'try{Object.defineProperty(window,"localStorage",{value:mk(' + storageJSON + ',true),configurable:true,enumerable:true});}catch(e){}\n' +
      'try{Object.defineProperty(window,"sessionStorage",{value:mk({},false),configurable:true,enumerable:true});}catch(e){}\n' +
      'var _al=window.alert;window.alert=function(m){send("log",{level:"info",text:"🔔 alert: "+fmt.formatValue(m)});try{_al.call(window,m);}catch(e){}};\n' +
      'var _st=window.setTimeout,_ct=window.clearTimeout,pend={},npend=0,isDone=false,idleQ=false;\n' +
      'function chk(){if(idleQ)return;idleQ=true;_st(function(){idleQ=false;if(isDone&&npend===0)send("idle",{});},0);}\n' +
      'window.setTimeout=function(fn,ms){var a=Array.prototype.slice.call(arguments,2);var id=_st(function(){if(pend[id]){delete pend[id];npend--;}try{typeof fn==="function"?fn.apply(window,a):0;}finally{chk();}},ms);pend[id]=1;npend++;return id;};\n' +
      'window.clearTimeout=function(id){if(pend[id]){delete pend[id];npend--;chk();}_ct(id);};\n' +
      'if(window.fetch){var _f=window.fetch;window.fetch=function(){npend++;var done=function(){npend--;chk();};var p=_f.apply(window,arguments);p.then(done,done);return p;};}\n' +
      'window.__jsaDone=function(){isDone=true;send("done",{pending:npend});chk();};\n' +
      '})();';
  }

  var BASE_CSS = 'html,body{margin:0;padding:0}body{font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;padding:16px;color:#1a1f33;background:#fff;line-height:1.5}button{font:inherit;cursor:pointer}*{box-sizing:border-box}';

  function buildDoc(src, token, storageJSON) {
    var js = loopProtect(String(src.js || '')).replace(/<\/script/gi, '<\\/script');
    var tests = src.tests ? String(src.tests).replace(/<\/script/gi, '<\\/script') : '';
    var head = '<!DOCTYPE html>\n<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n' +
      '<style>' + BASE_CSS + '</style>\n<style>' + String(src.css || '').replace(/<\/style/gi, '<\\/style') + '</style>\n' +
      '<script>' + bridgeSource(token, storageJSON) + '</script>\n</head>\n<body>\n' + String(src.html || '') + '\n<script>\n';
    var offset = head.split('\n').length - 1; // number of lines before student code
    var doc = head + js + (tests ? '\n;' + tests : '') + '\n</script>\n<script>window.__jsaDone&&window.__jsaDone();</script>\n</body></html>';
    return { doc: doc, offset: offset, codeLines: js.split('\n').length };
  }

  /* ---------- message routing ---------- */
  var registry = {};
  window.addEventListener('message', function (e) {
    var d = e.data;
    if (!d || typeof d !== 'object' || typeof d.__jsa !== 'string') return;
    var sb = registry[d.__jsa];
    if (!sb || !sb.iframe || e.source !== sb.iframe.contentWindow) return;
    sb._handle(d.type, d.payload || {});
  });

  function storageKeyFor(sid) { return 'jsacademy.sandbox.' + (sid || 'guest'); }
  function readStorage(sid) {
    try { return window.localStorage.getItem(storageKeyFor(sid)) || '{}'; } catch (e) { return '{}'; }
  }
  function writeStorage(sid, obj) {
    try {
      var s = JSON.stringify(obj || {});
      if (s.length > 400000) return false;
      window.localStorage.setItem(storageKeyFor(sid), s);
      return true;
    } catch (e) { return false; }
  }

  /* ---------- Sandbox ---------- */
  function Sandbox(opts) {
    this.opts = opts || {};
    this.iframe = null;
    this.token = null;
    this.meta = null;
  }
  Sandbox.prototype.run = function (src) {
    this.stop();
    var o = this.opts;
    var token = 'jsa' + Math.random().toString(36).slice(2) + Date.now().toString(36);
    this.token = token;
    registry[token] = this;
    var sid = JSA.store ? JSA.store.currentStudentId() : null;
    this.sid = sid;
    var storageJSON = readStorage(sid);
    try { JSON.parse(storageJSON); } catch (e) { storageJSON = '{}'; }
    var built = buildDoc(src, token, storageJSON);
    this.meta = built;
    var iframe = document.createElement('iframe');
    iframe.setAttribute('sandbox', 'allow-scripts allow-modals allow-forms');
    iframe.setAttribute('title', o.title || 'Code output');
    iframe.setAttribute('referrerpolicy', 'no-referrer');
    iframe.className = o.frameClass || 'preview-frame';
    if (o.hidden) {
      iframe.style.cssText = 'position:fixed;right:0;bottom:0;width:2px;height:2px;opacity:0.01;pointer-events:none;border:0;z-index:-1';
      iframe.setAttribute('aria-hidden', 'true');
      iframe.tabIndex = -1;
      document.body.appendChild(iframe);
    } else {
      (o.container || document.body).appendChild(iframe);
    }
    this.iframe = iframe;
    iframe.srcdoc = built.doc;
    if (o.onStart) o.onStart();
  };
  Sandbox.prototype._handle = function (type, p) {
    var o = this.opts;
    if (type === 'log' && o.onLog) o.onLog({ level: p.level || 'log', text: String(p.text) });
    else if (type === 'table' && o.onTable) o.onTable(p);
    else if (type === 'clear' && o.onClear) o.onClear();
    else if (type === 'error') {
      var line = 0;
      if (p.line && this.meta) {
        line = p.line - this.meta.offset;
        if (line < 1 || line > this.meta.codeLines + 1) line = 0;
      }
      var fe = friendlyError(p.message);
      fe.line = line;
      if (o.onError) o.onError(fe);
    } else if (type === 'storage') {
      writeStorage(this.sid, p);
    } else if (type === 'done' && o.onDone) o.onDone(p || {});
    else if (type === 'idle' && o.onIdle) o.onIdle();
  };
  Sandbox.prototype.stop = function () {
    if (this.token) delete registry[this.token];
    if (this.iframe) { this.iframe.remove(); this.iframe = null; }
    this.token = null;
  };

  /* Run code invisibly and collect console output (used for auto-checking) */
  /* How long to wait for timers/promises after the code finishes.
     Sums the literal setTimeout delays in the code (sequential awaits add up). */
  function settleFor(code) {
    code = String(code || '');
    if (!/setTimeout|setInterval|Promise|await|fetch/.test(code)) return 350;
    var total = 0;
    var re = /setTimeout\s*\([\s\S]*?,\s*(\d+)\s*\)/g, m;
    while ((m = re.exec(code))) total += Number(m[1]);
    var nums = code.match(/\b\d{3,5}\b/g) || [];
    nums.forEach(function (n) { n = Number(n); if (n >= 100 && n <= 5000) total = Math.max(total, n); });
    return Math.min(10000, Math.max(800, Math.round(total * 1.5) + 800));
  }
  function runHeadless(src, opts) {
    opts = opts || {};
    if (!opts.settle) opts.settle = settleFor((src.js || '') + '\n' + (src.tests || ''));
    if (!opts.timeout || opts.timeout < opts.settle + 2000) opts.timeout = opts.settle + 4000;
    return new Promise(function (resolve) {
      var lines = [];
      var errors = [];
      var finished = false;
      var settleTimer = null;
      var sb = new Sandbox({
        hidden: true,
        onLog: function (l) { lines.push(l); },
        onTable: function (t) { lines.push({ level: 'log', text: JSON.stringify(t.rows) }); },
        onError: function (e) { errors.push(e); },
        onDone: function (d) {
          clearTimeout(settleTimer);
          // timers still pending → wait for the "idle" signal (hard timeout still applies)
          if (d && d.pending > 0) { if (hard) { clearTimeout(hard); hard = setTimeout(finish, Math.max(opts.timeout, 10000)); } return; }
          settleTimer = setTimeout(finish, opts.settle || 350);
        },
        onIdle: function () { clearTimeout(settleTimer); settleTimer = setTimeout(finish, 80); }
      });
      function finish() {
        if (finished) return;
        finished = true;
        clearTimeout(hard);
        sb.stop();
        resolve({ lines: lines, errors: errors, text: lines.map(function (l) { return l.text; }).join('\n') });
      }
      var hard = setTimeout(finish, opts.timeout || 5000);
      sb.run(src);
    });
  }

  JSA.loopProtect = loopProtect;
  JSA.friendlyError = friendlyError;
  JSA.Sandbox = Sandbox;
  JSA.settleFor = settleFor;
  JSA.runHeadless = runHeadless;
  JSA.sandboxStorage = { read: readStorage, write: writeStorage, key: storageKeyFor };
})();
