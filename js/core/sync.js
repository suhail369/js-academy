/* =====================================================================
   Optional multi-device sync.
   localStorage is per-browser, per-device — it does NOT sync by itself.
   When the app is served by server/server.js (or any server implementing
   GET/PUT /api/state) and sync is switched on in Settings, progress is
   pushed after changes and pulled every 30 s / when the tab is focused.
   ===================================================================== */
(function () {
  'use strict';
  var JSA = (window.JSA = window.JSA || {});
  var timer = null, pollTimer = null, busy = false, again = false;
  var status = { state: 'off', at: 0, error: '' };

  function S() { return JSA.store; }
  function cfg() { return S().settings(); }
  function endpoint() {
    var u = (cfg().syncUrl || '').trim();
    if (u) return u.replace(/\/+$/, '') + '/api/state';
    return '/api/state';
  }
  function canUse() {
    var u = (cfg().syncUrl || '').trim();
    return !!u || location.protocol === 'http:' || location.protocol === 'https:';
  }
  function enabled() { return !!(cfg().syncEnabled && canUse() && window.fetch); }
  function setStatus(state, error) {
    status = { state: state, at: Date.now(), error: error || '' };
    S().emit('sync-status', status);
  }

  function exchange(method) {
    if (!enabled()) return Promise.resolve(false);
    if (busy) { again = true; return Promise.resolve(false); }
    busy = true;
    setStatus('syncing');
    var headers = { 'Content-Type': 'application/json' };
    if (cfg().syncKey) headers['X-Sync-Key'] = cfg().syncKey;
    var opts = { method: method, headers: headers, cache: 'no-store' };
    if (method === 'PUT') opts.body = JSON.stringify(S().state);
    return fetch(endpoint(), opts).then(function (r) {
      if (r.status === 401) throw new Error('Wrong sync key');
      if (!r.ok) throw new Error('Server replied ' + r.status);
      return r.json();
    }).then(function (remote) {
      var local = S().state;
      if (remote && remote.progress) {
        var merged = JSA.merge.keepLocal(JSA.merge.mergeState(local, remote), local);
        if (JSON.stringify(merged) !== JSON.stringify(local)) S().replaceState(merged);
        // the server didn't have everything we have → push
        if (method === 'GET' && JSON.stringify(JSA.merge.mergeState(remote, local).progress) !== JSON.stringify(remote.progress)) again = true;
      } else if (method === 'GET') again = true; // empty server: upload ours
      setStatus('ok');
      return true;
    }).catch(function (e) {
      setStatus('error', e && e.message ? e.message : 'Could not reach the sync server');
      return false;
    }).then(function (ok) {
      busy = false;
      if (again) { again = false; schedulePush(); }
      return ok;
    });
  }
  function schedulePush() {
    if (!enabled()) return;
    clearTimeout(timer);
    timer = setTimeout(function () { exchange('PUT'); }, 1500);
  }
  function pull() { return exchange('GET'); }
  function init() {
    clearInterval(pollTimer);
    if (!enabled()) { setStatus('off'); return; }
    pull();
    pollTimer = setInterval(function () { if (!document.hidden) pull(); }, 30000);
  }
  window.addEventListener('focus', function () { if (enabled()) pull(); });

  JSA.sync = { enabled: enabled, canUse: canUse, init: init, pull: pull, push: function () { return exchange('PUT'); }, schedulePush: schedulePush, status: function () { return status; } };
})();
