/* =====================================================================
   Optional cloud sync with Firebase (Authentication + Cloud Firestore).

   - localStorage stays the main, offline-first store. The cloud is a copy
     that devices signed in to the SAME family account share.
   - Nothing is loaded from Firebase until someone signs in on this device.
   - Firestore layout (one folder per account, locked by firestore.rules):
       academies/{uid}/docs/meta      { json, ts }  students + shared settings
       academies/{uid}/docs/teacher   { json, ts }  assignments, reviews, notes…
       academies/{uid}/docs/p-<sid>   { json, ts }  one student's progress
     Data is stored as a JSON string so any value shape is allowed and each
     record stays well under Firestore's 1 MiB document limit.
   - Merge: three-way per record. "base" = a hash of what this device last
     synced. If only one side changed since then, that side wins; if both
     changed, the newer timestamp wins. On the first sync of a device the
     cloud's profiles/settings win and each student's progress is the newer
     of the two copies (the same rule as the home server).
   ===================================================================== */
(function () {
  'use strict';
  var JSA = (window.JSA = window.JSA || {});

  var SDK_VERSION = '10.14.1';
  var SDK_URLS = ['app', 'auth', 'firestore'].map(function (n) {
    return 'https://www.gstatic.com/firebasejs/' + SDK_VERSION + '/firebase-' + n + '-compat.js';
  });
  var FLAG = 'jsacademy.cloud';          // '1' while this device is signed in
  var BACKUP = 'jsacademy.v1.before-cloud';
  var LOCAL_ONLY = ['theme', 'syncEnabled', 'syncUrl', 'syncKey'];
  var MAX_DOC = 900 * 1024;

  var sdkPromise = null, appReady = null, auth = null, db = null;
  var user = null, unsubscribe = null, remote = null;
  var pushTimer = null, busy = false, again = false;
  var status = { state: 'off', at: 0, error: '', email: '' };
  var backend = null;                    // replaceable for tests: { listen, write }

  function S() { return JSA.store; }
  function configured() { return !!(JSA.FIREBASE_CONFIG && JSA.FIREBASE_CONFIG.apiKey); }
  function canUse() { return configured() && (location.protocol === 'http:' || location.protocol === 'https:'); }
  function flagOn() { try { return window.localStorage.getItem(FLAG) === '1'; } catch (e) { return false; } }
  function setFlag(on) { try { if (on) window.localStorage.setItem(FLAG, '1'); else window.localStorage.removeItem(FLAG); } catch (e) { /* ignore */ } }
  function active() { return !!(user && remote); }

  function setStatus(state, error) {
    status = { state: state, at: Date.now(), error: error || '', email: user ? user.email : '' };
    if (S()) S().emit('cloud-status', status);
  }

  /* ---------- friendly error text ---------- */
  function friendly(e) {
    var c = (e && e.code) || '';
    var map = {
      'auth/invalid-credential': 'That email or password is not right.',
      'auth/wrong-password': 'That email or password is not right.',
      'auth/user-not-found': 'That email or password is not right.',
      'auth/invalid-email': 'That doesn’t look like an email address.',
      'auth/missing-password': 'Please type the password.',
      'auth/too-many-requests': 'Too many tries. Wait a few minutes, then try again.',
      'auth/network-request-failed': 'No internet connection — try again when you are online.',
      'auth/unauthorized-domain': 'This web address isn’t allowed yet. In Firebase console open Authentication → Settings → Authorized domains and add “' + location.hostname + '”.',
      'auth/operation-not-allowed': 'Email/password sign-in is switched off in Firebase (Authentication → Sign-in method).',
      'auth/user-disabled': 'This account has been disabled in Firebase.',
      'permission-denied': 'The cloud refused access. Check the Firestore rules (see README → Cloud sync).',
      'unavailable': 'Offline — progress is safe on this device and will sync when you are back online.',
      'resource-exhausted': 'The free daily cloud limit was reached. Sync will resume tomorrow.'
    };
    if (map[c]) return map[c];
    if (e && e.message && /Failed to load/.test(e.message)) return 'Couldn’t load Firebase — are you online?';
    return (e && e.message) || 'Something went wrong with cloud sync.';
  }

  /* ---------- Firebase SDK (loaded on demand from Google's CDN) ---------- */
  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = function () { reject(new Error('Failed to load ' + src)); };
      document.head.appendChild(s);
    });
  }
  function loadSdk() {
    if (window.firebase && window.firebase.firestore && window.firebase.auth) return Promise.resolve();
    if (!sdkPromise) {
      sdkPromise = SDK_URLS.reduce(function (p, url) { return p.then(function () { return loadScript(url); }); }, Promise.resolve())
        .catch(function (e) { sdkPromise = null; throw e; });
    }
    return sdkPromise;
  }
  function ensureApp() {
    if (appReady) return appReady;
    appReady = loadSdk().then(function () {
      var fb = window.firebase;
      if (!fb.apps.length) fb.initializeApp(JSA.FIREBASE_CONFIG);
      auth = fb.auth();
      db = fb.firestore();
      if (!backend) backend = firestoreBackend();
      return new Promise(function (resolve) {
        var first = true;
        auth.onAuthStateChanged(function (u) {
          onUser(u);
          if (first) { first = false; resolve(); }
        });
      });
    }).catch(function (e) { appReady = null; throw e; });
    return appReady;
  }

  function firestoreBackend() {
    function col(uid) { return db.collection('academies').doc(uid).collection('docs'); }
    return {
      listen: function (uid, onData, onError) {
        return col(uid).onSnapshot(function (snap) {
          var m = {};
          snap.forEach(function (d) { var x = d.data() || {}; if (typeof x.json === 'string') m[d.id] = { json: x.json, ts: x.ts || 0 }; });
          onData(m);
        }, onError);
      },
      write: function (uid, docs) {
        var batch = db.batch();
        Object.keys(docs).forEach(function (id) {
          batch.set(col(uid).doc(id), { json: docs[id].json, ts: docs[id].ts || 0, savedAt: window.firebase.firestore.FieldValue.serverTimestamp() });
        });
        return batch.commit();
      }
    };
  }

  /* ---------- state ⇄ cloud records ---------- */
  function docsFromState(st) {
    var out = {};
    var settings = {};
    Object.keys(st.settings || {}).forEach(function (k) { if (LOCAL_ONLY.indexOf(k) < 0) settings[k] = st.settings[k]; });
    out.meta = { json: JSON.stringify({ version: st.version || 1, students: st.students || {}, settings: settings }), ts: st.updatedAt || 0 };
    out.teacher = { json: JSON.stringify(st.teacher || {}), ts: (st.teacher && st.teacher.updatedAt) || 0 };
    Object.keys(st.progress || {}).forEach(function (sid) {
      var p = st.progress[sid];
      out['p-' + sid] = { json: JSON.stringify(p), ts: (p && p.updatedAt) || 0 };
    });
    return out;
  }
  function stateFromDocs(docs, local) {
    var meta = docs.meta ? JSON.parse(docs.meta.json) : { version: local.version, students: local.students, settings: local.settings };
    var ns = {
      version: meta.version || 1,
      firstRun: false,
      active: local.active,
      students: meta.students || {},
      settings: Object.assign({}, meta.settings || {}),
      progress: {},
      teacher: docs.teacher ? JSON.parse(docs.teacher.json) : local.teacher,
      updatedAt: 0
    };
    LOCAL_ONLY.forEach(function (k) { if (local.settings && k in local.settings) ns.settings[k] = local.settings[k]; });
    Object.keys(docs).forEach(function (id) {
      ns.updatedAt = Math.max(ns.updatedAt, docs[id].ts || 0);
      if (id.indexOf('p-') === 0) ns.progress[id.slice(2)] = JSON.parse(docs[id].json);
    });
    if (ns.active && ns.active !== 'teacher' && !ns.students[ns.active]) ns.active = null;
    return ns;
  }

  function hashOf(s) { return JSA.util.hash(s) + ':' + s.length; }
  function baseKey() { return 'jsacademy.cloudbase.' + (user ? user.uid : 'none'); }
  function loadBase() { try { return JSON.parse(window.localStorage.getItem(baseKey()) || '{}'); } catch (e) { return {}; } }
  function saveBase(b) { try { window.localStorage.setItem(baseKey(), JSON.stringify(b)); } catch (e) { /* ignore */ } }

  /* Decide, record by record, which copy wins. Returns what was done. */
  function reconcile() {
    if (!user || !remote) return { skipped: true };
    var st = S().state;
    var local = docsFromState(st);
    var base = loadBase();
    var first = !Object.keys(base).length;
    if (first && Object.keys(remote).length) {
      try { if (!window.localStorage.getItem(BACKUP)) window.localStorage.setItem(BACKUP, JSON.stringify(st)); } catch (e) { /* ignore */ }
    }
    var ids = {};
    Object.keys(local).forEach(function (k) { ids[k] = 1; });
    Object.keys(remote).forEach(function (k) { ids[k] = 1; });
    var chosen = {}, toPush = {}, tookRemote = false;
    Object.keys(ids).forEach(function (id) {
      var L = local[id], R = remote[id], B = base[id];
      if (!R) { chosen[id] = L; toPush[id] = L; return; }
      if (!L) { chosen[id] = R; base[id] = hashOf(R.json); tookRemote = true; return; }
      if (L.json === R.json) { chosen[id] = L; base[id] = hashOf(R.json); return; }
      var useLocal;
      if (first) useLocal = id === 'meta' ? false : (L.ts || 0) > (R.ts || 0);
      else {
        var lc = hashOf(L.json) !== B, rc = hashOf(R.json) !== B;
        useLocal = rc && !lc ? false : lc && !rc ? true : (L.ts || 0) >= (R.ts || 0);
      }
      if (useLocal) { chosen[id] = L; toPush[id] = L; }
      else { chosen[id] = R; base[id] = hashOf(R.json); tookRemote = true; }
    });
    saveBase(base);
    if (tookRemote) S().replaceState(stateFromDocs(chosen, st));
    var n = Object.keys(toPush).length;
    if (n) write(toPush);
    else if (!busy) setStatus('ok');
    return { tookRemote: tookRemote, pushed: Object.keys(toPush) };
  }

  function write(docs) {
    if (busy) { again = true; return; }
    var big = Object.keys(docs).filter(function (id) { return docs[id].json.length > MAX_DOC; });
    if (big.length) { setStatus('error', 'One record is too big for the cloud (' + big.join(', ') + '). Export a backup in Settings.'); return; }
    busy = true;
    setStatus('syncing');
    var uid = user.uid;
    backend.write(uid, docs).then(function () {
      if (!user || user.uid !== uid) return;
      var base = loadBase();
      Object.keys(docs).forEach(function (id) { base[id] = hashOf(docs[id].json); });
      saveBase(base);
      setStatus('ok');
    }).catch(function (e) {
      setStatus('error', friendly(e));
    }).then(function () {
      busy = false;
      if (again) { again = false; schedulePush(); }
    });
  }

  function schedulePush() {
    if (!active()) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(reconcile, 1500);
  }

  /* ---------- auth ---------- */
  function onUser(u) {
    if (unsubscribe) { unsubscribe(); unsubscribe = null; }
    remote = null;
    user = u || null;
    if (!user) { setStatus(flagOn() ? 'signed-out' : 'off'); return; }
    setFlag(true);
    setStatus('syncing');
    unsubscribe = backend.listen(user.uid, function (docs) {
      remote = docs;
      reconcile();
    }, function (e) {
      setStatus('error', friendly(e));
    });
  }

  function init() {
    if (!canUse()) { setStatus(configured() ? 'unavailable' : 'off'); return Promise.resolve(); }
    if (!flagOn()) { setStatus('off'); return Promise.resolve(); }
    setStatus('syncing');
    return ensureApp().catch(function (e) { setStatus('error', friendly(e)); });
  }
  function signIn(email, password) {
    return ensureApp().then(function () {
      return auth.signInWithEmailAndPassword(String(email || '').trim(), password || '');
    }).then(function () { setFlag(true); return true; }, function (e) { throw new Error(friendly(e)); });
  }
  function signOut() {
    setFlag(false);
    clearTimeout(pushTimer);
    var p = auth ? auth.signOut() : Promise.resolve();
    return p.then(function () { setStatus('off'); });
  }
  function resetPassword(email) {
    return ensureApp().then(function () { return auth.sendPasswordResetEmail(String(email || '').trim()); })
      .catch(function (e) { throw new Error(friendly(e)); });
  }
  function syncNow() {
    if (!active()) return init();
    reconcile();
    return Promise.resolve();
  }

  /* ---------- UI: sign-in dialog ---------- */
  function signInDialog(onDone) {
    var U = JSA.util, h = U.h;
    var email = h('input', { class: 'input', type: 'email', autocomplete: 'username', placeholder: 'family@example.com' });
    var pw = h('input', { class: 'input', type: 'password', autocomplete: 'current-password' });
    var msg = h('div', { class: 'small', role: 'alert' });
    var busyNow = false;
    var m = JSA.ui.modal({
      title: '☁️ Sign in to cloud sync',
      content: h('div', { class: 'stack' },
        h('p', { class: 'muted mb-0 small', html: U.md('Use the **family account** your teacher made in Firebase. Sign in once on each device — it stays signed in. Progress saved on this device is kept and combined with the cloud copy.') }),
        h('div', { class: 'field' }, h('label', null, 'Email'), email),
        h('div', { class: 'field' }, h('label', null, 'Password'), pw),
        h('a', { href: '#', class: 'small', onClick: function (e) {
          e.preventDefault();
          if (!email.value.trim()) { msg.textContent = 'Type the email first, then press “Forgot password?”.'; return; }
          resetPassword(email.value).then(function () { msg.textContent = '📧 A password-reset email is on its way.'; }, function (er) { msg.textContent = '❌ ' + er.message; });
        } }, 'Forgot password?'),
        msg),
      actions: [
        { label: 'Cancel', class: 'btn-ghost' },
        { label: 'Sign in', class: 'btn-primary', onClick: function (close) {
          if (busyNow) return false;
          busyNow = true;
          msg.textContent = '🔄 Signing in…';
          signIn(email.value, pw.value).then(function () {
            close();
            JSA.ui.toast('Signed in', 'Cloud sync is on for this device.', { icon: '☁️' });
            if (onDone) onDone(true);
          }, function (er) {
            busyNow = false;
            msg.textContent = '❌ ' + er.message;
          });
          return false;
        } }
      ]
    });
    pw.addEventListener('keydown', function (e) { if (e.key === 'Enter') m.box.querySelector('.modal-foot .btn-primary').click(); });
    return m;
  }

  function statusText() {
    var st = status, U = JSA.util;
    if (!configured()) return 'Cloud sync is not set up (js/core/firebase-config.js is empty).';
    if (!canUse()) return '⚠️ Cloud sync needs the website to be opened from a web address (for example your Netlify site), not straight from a file.';
    switch (st.state) {
      case 'ok': return '✅ Synced ' + U.relTime(st.at) + (st.email ? ' · signed in as ' + st.email : '');
      case 'syncing': return '🔄 Syncing…' + (st.email ? ' (' + st.email + ')' : '');
      case 'error': return '❌ ' + st.error;
      case 'signed-out': return 'Signed out — progress stays on this device only.';
      default: return 'Cloud sync is off — progress stays on this device only.';
    }
  }

  JSA.cloud = {
    configured: configured, canUse: canUse, active: active, init: init,
    signIn: signIn, signOut: signOut, resetPassword: resetPassword, syncNow: syncNow,
    schedulePush: schedulePush, signInDialog: signInDialog, statusText: statusText,
    status: function () { return status; }, user: function () { return user; },
    /* test hooks (used by the browser test script, not by the app) */
    _test: {
      docsFromState: docsFromState, stateFromDocs: stateFromDocs, reconcile: reconcile,
      attach: function (fakeBackend, fakeUser) { backend = fakeBackend; onUser(fakeUser); },
      detach: function () { onUser(null); backend = null; }
    }
  };
})();
