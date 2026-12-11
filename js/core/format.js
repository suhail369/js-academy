/* =====================================================================
   Console value formatter — shared by:
     • the sandbox iframe (injected as source text)
     • tools/validate.js (Node) to verify expected outputs
   Keep it dependency-free and self-contained.
   Rules (kid-friendly, close to browser consoles):
     console.log("hi", 5)        -> hi 5
     ["a", 1, true]              -> ["a", 1, true]
     { name: "Rex", age: 3 }     -> { name: "Rex", age: 3 }
     function greet(){}          -> [Function: greet]
   ===================================================================== */
function jsaFormatFactory() {
  var MAX_DEPTH = 4;
  var MAX_ITEMS = 100;
  var IDENT = /^[A-Za-z_$][A-Za-z0-9_$]*$/;

  function quote(s) {
    return JSON.stringify(String(s));
  }

  function fnName(f) {
    var src = '';
    try { src = Function.prototype.toString.call(f); } catch (e) { /* ignore */ }
    if (/^class[\s{]/.test(src)) return '[class ' + (f.name || '(anonymous)') + ']';
    return '[Function: ' + (f.name || '(anonymous)') + ']';
  }

  function isElement(v) {
    return v && typeof v === 'object' && typeof v.nodeType === 'number' && typeof v.nodeName === 'string';
  }

  function formatElement(el) {
    if (el.nodeType === 3) return '#text ' + quote(el.textContent);
    if (el.nodeType === 9) return '#document';
    if (el.nodeType !== 1) return '[' + el.nodeName + ']';
    var tag = el.nodeName.toLowerCase();
    var attrs = '';
    if (el.id) attrs += ' id="' + el.id + '"';
    if (el.className && typeof el.className === 'string') attrs += ' class="' + el.className + '"';
    var text = (el.textContent || '').replace(/\s+/g, ' ').trim();
    if (text.length > 30) text = text.slice(0, 30) + '…';
    return '<' + tag + attrs + '>' + text + '</' + tag + '>';
  }

  function fmt(v, depth, seen) {
    var t = typeof v;
    if (v === null) return 'null';
    if (t === 'undefined') return 'undefined';
    if (t === 'string') return quote(v);
    if (t === 'number') return (v === 0 && 1 / v < 0) ? '-0' : String(v);
    if (t === 'boolean') return String(v);
    if (t === 'bigint') return String(v) + 'n';
    if (t === 'symbol') return String(v);
    if (t === 'function') return fnName(v);

    // objects
    if (isElement(v)) return formatElement(v);
    if (seen.indexOf(v) !== -1) return '[Circular]';
    var tag = Object.prototype.toString.call(v);
    if (tag === '[object Error]' || (typeof v.message === 'string' && typeof v.name === 'string' && typeof v.stack === 'string')) {
      return v.name + ': ' + v.message;
    }
    if (tag === '[object Date]') return isNaN(v.getTime()) ? 'Invalid Date' : v.toString();
    if (tag === '[object RegExp]') return String(v);
    if (tag === '[object Promise]') return 'Promise { … }';
    if (tag === '[object Map]') {
      if (depth > MAX_DEPTH) return '[Map]';
      var mParts = [];
      seen.push(v);
      v.forEach(function (val, key) { mParts.push(fmt(key, depth + 1, seen) + ' => ' + fmt(val, depth + 1, seen)); });
      seen.pop();
      return 'Map(' + v.size + ') {' + (mParts.length ? ' ' + mParts.join(', ') + ' ' : '') + '}';
    }
    if (tag === '[object Set]') {
      if (depth > MAX_DEPTH) return '[Set]';
      var sParts = [];
      seen.push(v);
      v.forEach(function (val) { sParts.push(fmt(val, depth + 1, seen)); });
      seen.pop();
      return 'Set(' + v.size + ') {' + (sParts.length ? ' ' + sParts.join(', ') + ' ' : '') + '}';
    }

    if (Array.isArray(v)) {
      if (depth > MAX_DEPTH) return '[Array]';
      seen.push(v);
      var parts = [];
      var n = Math.min(v.length, MAX_ITEMS);
      for (var i = 0; i < n; i++) {
        parts.push(i in v ? fmt(v[i], depth + 1, seen) : 'empty');
      }
      if (v.length > MAX_ITEMS) parts.push('... ' + (v.length - MAX_ITEMS) + ' more items');
      seen.pop();
      return '[' + parts.join(', ') + ']';
    }

    // NodeList / HTMLCollection
    if (tag === '[object NodeList]' || tag === '[object HTMLCollection]') {
      var items = [];
      for (var k = 0; k < v.length && k < MAX_ITEMS; k++) items.push(fmt(v[k], depth + 1, seen));
      return (tag === '[object NodeList]' ? 'NodeList' : 'HTMLCollection') + '(' + v.length + ') [' + items.join(', ') + ']';
    }

    if (depth > MAX_DEPTH) return '[Object]';
    var keys;
    try { keys = Object.keys(v); } catch (e) { return '[Object]'; }
    var proto = Object.getPrototypeOf(v);
    var ctorName = '';
    if (proto && proto !== Object.prototype && proto.constructor && proto.constructor.name && proto.constructor.name !== 'Object') {
      ctorName = proto.constructor.name + ' ';
    }
    if (!keys.length) return ctorName + '{}';
    seen.push(v);
    var props = [];
    for (var j = 0; j < keys.length && j < MAX_ITEMS; j++) {
      var key = keys[j];
      var val;
      try { val = v[key]; } catch (e2) { val = '[Getter]'; }
      props.push((IDENT.test(key) ? key : quote(key)) + ': ' + fmt(val, depth + 1, seen));
    }
    if (keys.length > MAX_ITEMS) props.push('... ' + (keys.length - MAX_ITEMS) + ' more');
    seen.pop();
    return ctorName + '{ ' + props.join(', ') + ' }';
  }

  function formatValue(v) {
    if (typeof v === 'string') return v;
    return fmt(v, 0, []);
  }

  function formatArgs(args) {
    var out = [];
    for (var i = 0; i < args.length; i++) out.push(formatValue(args[i]));
    return out.join(' ');
  }

  return { formatValue: formatValue, formatArgs: formatArgs, inspect: function (v) { return fmt(v, 0, []); } };
}

(function (root) {
  var api = jsaFormatFactory();
  api.factorySource = jsaFormatFactory.toString();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) {
    root.JSA = root.JSA || {};
    root.JSA.format = api;
  }
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : null));
