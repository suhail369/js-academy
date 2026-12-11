/* =====================================================================
   State merge — shared by the browser (js/core/sync.js) and the optional
   Node sync server (server/server.js). Each student's progress is merged
   as a whole unit using its own updatedAt timestamp, so two devices used by
   different students never overwrite each other's work.
   ===================================================================== */
(function (root) {
  'use strict';
  function clone(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }
  var LOCAL_ONLY = ['theme', 'syncEnabled', 'syncUrl', 'syncKey'];

  function mergeState(a, b) {
    if (!a || typeof a !== 'object') return clone(b);
    if (!b || typeof b !== 'object') return clone(a);
    var newer = (a.updatedAt || 0) >= (b.updatedAt || 0) ? a : b;
    var out = clone(newer);
    // students' progress: newest per student wins
    out.progress = {};
    var ids = {};
    Object.keys(a.progress || {}).forEach(function (k) { ids[k] = 1; });
    Object.keys(b.progress || {}).forEach(function (k) { ids[k] = 1; });
    Object.keys(ids).forEach(function (id) {
      var pa = (a.progress || {})[id], pb = (b.progress || {})[id];
      out.progress[id] = clone(!pa ? pb : !pb ? pa : ((pa.updatedAt || 0) >= (pb.updatedAt || 0) ? pa : pb));
    });
    // student profiles: union (newer wins on conflicts)
    var older = newer === a ? b : a;
    out.students = Object.assign({}, clone(older.students || {}), clone(newer.students || {}));
    // teacher data: newest wins
    var ta = a.teacher || {}, tb = b.teacher || {};
    out.teacher = clone((ta.updatedAt || 0) >= (tb.updatedAt || 0) ? ta : tb);
    out.updatedAt = Math.max(a.updatedAt || 0, b.updatedAt || 0);
    return out;
  }
  /* Keep this device's own preferences (theme, active profile, sync settings) */
  function keepLocal(merged, local) {
    var out = clone(merged);
    out.active = local.active;
    out.firstRun = local.firstRun && merged.firstRun;
    out.settings = out.settings || {};
    LOCAL_ONLY.forEach(function (k) { if (local.settings && k in local.settings) out.settings[k] = local.settings[k]; });
    return out;
  }
  var api = { mergeState: mergeState, keepLocal: keepLocal };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.JSA = root.JSA || {}; root.JSA.merge = api; }
})(typeof window !== 'undefined' ? window : this);
