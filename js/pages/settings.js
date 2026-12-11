/* Settings (teacher only): students, paths, PIN, lesson locking, course
   start, theme, backup/restore, reset, multi-device sync */
(function () {
  'use strict';
  var JSA = window.JSA;
  var U = JSA.util;
  var h = U.h;

  function section(title, desc, body) {
    return h('section', { class: 'card stack mb-3' }, h('div', null, h('h3', { class: 'mb-0' }, title), desc ? h('p', { class: 'small muted mb-0', html: U.md(desc) }) : null), body);
  }

  JSA.pages.settings = {
    render: function (el) {
      var S = JSA.store;
      var set = S.settings();
      JSA.setTitle('Settings');
      el.appendChild(h('div', { class: 'page-head' }, h('div', { class: 'grow' }, h('div', { class: 'eyebrow' }, '🎓 Teacher'), h('h1', null, 'Settings'))));

      /* students */
      var stuWrap = h('div', { class: 'grid grid-2' });
      S.studentIds().forEach(function (id) {
        var s = S.student(id);
        var name = h('input', { class: 'input', value: s.name, maxlength: 24 });
        var age = h('input', { class: 'input', type: 'number', min: 6, max: 18, value: s.age });
        var path = h('select', { class: 'select' }, h('option', { value: 'explorer', selected: s.path === 'explorer' }, '🧭 Explorer'), h('option', { value: 'challenger', selected: s.path === 'challenger' }, '⚡ Challenger'));
        var avatar = s.avatar;
        var av = h('span', { class: 'avatar lg' }, avatar);
        stuWrap.appendChild(h('div', { class: 'card flat stack-sm' },
          h('div', { class: 'row' }, av, h('b', null, id === 's1' ? 'Student 1' : 'Student 2')),
          h('div', { class: 'form-grid' }, h('div', { class: 'field' }, h('label', null, 'Name'), name), h('div', { class: 'field' }, h('label', null, 'Age'), age)),
          h('div', { class: 'field' }, h('label', null, 'Learning path'), path),
          h('div', { class: 'field' }, h('label', null, 'Avatar'), JSA.avatarPicker(avatar, function (a) { avatar = a; av.textContent = a; })),
          h('div', { class: 'btn-row' },
            h('button', { class: 'btn btn-primary btn-sm', onClick: function () { S.updateStudent(id, { name: name.value.trim() || s.name, age: Number(age.value) || s.age, path: path.value, avatar: avatar }); JSA.ui.toast('Saved', '', { icon: '✅' }); } }, 'Save'),
            h('button', {
              class: 'btn btn-sm btn-ghost', onClick: function () {
                JSA.ui.confirm('Reset ' + s.name + '\'s progress?', 'All lessons, quiz scores, XP, badges and saved code for ' + s.name + ' will be erased on this device. This cannot be undone. (Export a backup first if unsure.)', 'Reset progress', true).then(function (ok) { if (ok) { S.resetStudent(id); JSA.ui.toast('Progress reset', s.name, { icon: '🧹' }); } });
              }
            }, U.iconEl('trash', 14), 'Reset progress'))));
      });
      el.appendChild(section('👧👦 Students', 'Both paths teach the same JavaScript; the Academy suggests switching based on quiz results, not age.', stuWrap));

      /* teaching */
      var lock = h('input', { type: 'checkbox', checked: set.lockLessons });
      lock.addEventListener('change', function () { S.setSetting('lockLessons', lock.checked); });
      var start = h('input', { class: 'input', type: 'date', value: set.courseStart, style: { maxWidth: '220px' } });
      start.addEventListener('change', function () { if (start.value) S.setSetting('courseStart', start.value); });
      el.appendChild(section('📚 Teaching', null, h('div', { class: 'stack' },
        h('label', { class: 'check' }, lock, 'Unlock lessons in order (students must finish a lesson before the next opens)'),
        h('div', { class: 'field' }, h('label', null, 'Course start date (week 1 of the timetable)'), start))));

      /* PIN */
      var pin1 = h('input', { class: 'input', type: 'password', inputmode: 'numeric', autocomplete: 'new-password', placeholder: 'New PIN', style: { maxWidth: '200px' } });
      el.appendChild(section('🔒 Teacher PIN', 'Stops students opening Teacher mode and seeing answers. It is an honesty lock, not strong security — anyone with access to the browser\'s developer tools could get around it.',
        h('div', { class: 'row-wrap' }, pin1,
          h('button', { class: 'btn btn-sm btn-primary', onClick: function () { if (!/^\S{3,}$/.test(pin1.value)) { JSA.ui.toast('PIN too short', 'Use at least 3 characters.', { icon: '⚠️' }); return; } S.setSetting('pinHash', U.hash(pin1.value)); pin1.value = ''; JSA.ui.toast('PIN set', '', { icon: '🔒' }); JSA.rerender(); } }, set.pinHash ? 'Change PIN' : 'Set PIN'),
          set.pinHash ? h('button', { class: 'btn btn-sm btn-ghost', onClick: function () { S.setSetting('pinHash', null); JSA.ui.toast('PIN removed', '', { icon: '🔓' }); JSA.rerender(); } }, 'Remove PIN') : null)));

      /* appearance */
      var theme = h('select', { class: 'select', style: { maxWidth: '220px' } }, [['system', 'Match device'], ['dark', 'Dark'], ['light', 'Light']].map(function (t) { return h('option', { value: t[0], selected: set.theme === t[0] }, t[1]); }));
      theme.addEventListener('change', function () { S.setSetting('theme', theme.value); JSA.refreshChrome(); });
      el.appendChild(section('🎨 Appearance', null, theme));

      /* backup */
      var file = h('input', { type: 'file', accept: '.json,application/json', class: 'hidden' });
      file.addEventListener('change', function () {
        var f = file.files[0];
        if (!f) return;
        var r = new FileReader();
        r.onload = function () {
          JSA.ui.confirm('Restore this backup?', 'Everything on this device will be replaced with the backup from "' + f.name + '".', 'Restore', true).then(function (ok) {
            if (!ok) return;
            try { S.importData(String(r.result)); S.saveNow(); JSA.ui.toast('Backup restored', '', { icon: '✅' }); setTimeout(function () { location.reload(); }, 600); }
            catch (e) { JSA.ui.toast('Could not restore', 'That file isn\'t a JS Academy backup.', { icon: '⚠️' }); }
          });
        };
        r.readAsText(f);
        file.value = '';
      });
      el.appendChild(section('💾 Backup & restore', 'Progress lives in **this browser on this device** (localStorage). Clearing browser data deletes it, so export a backup now and then. A backup file can also move progress to another computer.',
        h('div', { class: 'btn-row' },
          h('button', { class: 'btn', onClick: function () { U.download('js-academy-backup-' + U.dayKey() + '.json', S.exportData()); } }, U.iconEl('download', 16), 'Export backup'),
          h('button', { class: 'btn', onClick: function () { file.click(); } }, U.iconEl('upload', 16), 'Import backup'), file,
          h('button', {
            class: 'btn btn-danger', onClick: function () {
              JSA.ui.confirm('Erase everything?', 'All progress for both students, assignments, questions and settings will be permanently deleted from this browser. This cannot be undone.', 'Erase everything', true).then(function (ok) { if (ok) { S.resetAll(); location.hash = '#/'; location.reload(); } });
            }
          }, U.iconEl('trash', 16), 'Erase all data'))));

      /* cloud sync (Firebase) */
      var offCloud = function () {};
      if (JSA.cloud && JSA.cloud.configured()) {
        var cstat = h('div', { class: 'small' });
        var cbtns = h('div', { class: 'btn-row' });
        var drawCloud = function () {
          cstat.textContent = JSA.cloud.statusText();
          U.clear(cbtns);
          if (!JSA.cloud.canUse()) return;
          if (JSA.cloud.user()) {
            cbtns.appendChild(h('button', { class: 'btn btn-sm', onClick: function () { JSA.cloud.syncNow(); } }, 'Sync now'));
            cbtns.appendChild(h('button', { class: 'btn btn-sm btn-ghost', onClick: function () {
              JSA.ui.confirm('Sign out of cloud sync?', 'This device stops syncing. Progress already saved on this device **stays here**, and the cloud copy is not deleted.', 'Sign out').then(function (ok) {
                if (ok) JSA.cloud.signOut().then(function () { JSA.ui.toast('Signed out', 'Cloud sync is off on this device.', { icon: '☁️' }); });
              });
            } }, 'Sign out'));
          } else {
            cbtns.appendChild(h('button', { class: 'btn btn-primary btn-sm', onClick: function () { JSA.cloud.signInDialog(); } }, '☁️ Sign in'));
          }
        };
        offCloud = S.on('cloud-status', drawCloud);
        drawCloud();
        el.appendChild(section('☁️ Cloud sync (recommended)',
          'Saves progress to your own **Firebase** project so every device signed in to the same family account shares it — laptop, tablet, or the published website. Progress is still saved on each device first, so the Academy keeps working offline and catches up later. Only the signed-in account can read the data (see `firestore.rules`).',
          h('div', { class: 'stack' }, cbtns, cstat)));
      }

      /* sync */
      var en = h('input', { type: 'checkbox', checked: !!set.syncEnabled });
      var url = h('input', { class: 'input', placeholder: 'Leave empty when the page is served by the JS Academy server', value: set.syncUrl || '' });
      var key = h('input', { class: 'input', type: 'password', autocomplete: 'off', placeholder: 'Only if the server was started with SYNC_KEY', value: set.syncKey || '' });
      var stat = h('div', { class: 'small' });
      function showStatus() {
        var st = JSA.sync ? JSA.sync.status() : { state: 'off' };
        var can = JSA.sync && JSA.sync.canUse();
        stat.textContent = !can ? '⚠️ Opened directly from a file (file://). Start the server (see README) and open the address it prints to use sync.' :
          st.state === 'ok' ? '✅ Synced ' + U.relTime(st.at) : st.state === 'syncing' ? '🔄 Syncing…' : st.state === 'error' ? '❌ ' + st.error : 'Sync is off — progress stays on this device only.';
      }
      var off = S.on('sync-status', showStatus);
      showStatus();
      el.appendChild(section('🔄 Home-network sync (advanced, optional)',
        'localStorage **does not** sync between devices. To share progress between, say, a laptop and a tablet, run the small included server on one computer: `node server/server.js`. Open the address it prints on every device, then switch sync on here **on each device**. Each student\'s progress is merged separately, so two students using two devices at the same time is fine.',
        h('div', { class: 'stack' },
          h('label', { class: 'check' }, en, 'Sync progress with the server'),
          h('div', { class: 'form-grid' }, h('div', { class: 'field' }, h('label', null, 'Server address (optional)'), url), h('div', { class: 'field' }, h('label', null, 'Sync key'), key)),
          h('div', { class: 'btn-row' },
            h('button', {
              class: 'btn btn-primary btn-sm', onClick: function () {
                S.state.settings.syncEnabled = en.checked;
                S.state.settings.syncUrl = url.value.trim();
                S.state.settings.syncKey = key.value;
                S.commit(null);
                JSA.sync.init();
                JSA.ui.toast('Sync settings saved', '', { icon: '🔄' });
              }
            }, 'Save sync settings'),
            h('button', { class: 'btn btn-sm', onClick: function () { JSA.sync.push(); } }, 'Sync now')),
          stat)));
      return function () { off(); offCloud(); };
    }
  };
})();
