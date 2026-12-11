/* Profile picker + first-run setup */
(function () {
  'use strict';
  var JSA = window.JSA;
  var U = JSA.util;
  var h = U.h;
  var AVATARS = ['🦊', '🐼', '🦁', '🐯', '🐸', '🐙', '🦄', '🐲', '🦉', '🐬', '🚀', '🤖', '👾', '⚡', '🌟', '🎮', '⚽', '🎨'];

  function avatarPicker(current, onPick) {
    var wrap = h('div', { class: 'emoji-pick' });
    AVATARS.forEach(function (a) {
      var b = h('button', { type: 'button', class: a === current ? 'sel' : '', 'aria-label': 'Avatar ' + a }, a);
      b.addEventListener('click', function () { wrap.querySelectorAll('button').forEach(function (x) { x.classList.remove('sel'); }); b.classList.add('sel'); onPick(a); });
      wrap.appendChild(b);
    });
    return wrap;
  }
  JSA.avatarPicker = avatarPicker;

  function studentFields(st) {
    var data = { name: st.name, age: st.age, avatar: st.avatar, path: st.path };
    var name = h('input', { class: 'input', value: st.name === 'Student 1' || st.name === 'Student 2' ? '' : st.name, placeholder: 'First name', maxlength: 24 });
    var age = h('input', { class: 'input', type: 'number', min: 6, max: 18, value: st.age });
    var path = h('select', { class: 'select' },
      h('option', { value: 'explorer', selected: st.path === 'explorer' }, '🧭 Explorer — steadier pace, more visuals & practice'),
      h('option', { value: 'challenger', selected: st.path === 'challenger' }, '⚡ Challenger — faster pace, harder problems'));
    var el = h('div', { class: 'card flat stack' },
      h('div', { class: 'row' }, h('span', { class: 'avatar lg', id: 'av-' + st.id }, st.avatar), h('h3', { class: 'mb-0' }, st.id === 's1' ? 'Student 1' : 'Student 2')),
      h('div', { class: 'form-grid' }, h('div', { class: 'field' }, h('label', null, 'Name'), name), h('div', { class: 'field' }, h('label', null, 'Age'), age)),
      h('div', { class: 'field' }, h('label', null, 'Avatar'), avatarPicker(st.avatar, function (a) { data.avatar = a; el.querySelector('#av-' + st.id).textContent = a; })),
      h('div', { class: 'field' }, h('label', null, 'Starting learning path'), path,
        h('span', { class: 'tiny faint' }, 'Both paths cover exactly the same JavaScript. The Academy will suggest switching paths based on real quiz results — not age.')));
    return {
      el: el,
      read: function () {
        data.name = name.value.trim() || (st.id === 's1' ? 'Student 1' : 'Student 2');
        data.age = Number(age.value) || st.age;
        data.path = path.value;
        return data;
      }
    };
  }

  function setupWizard(onDone) {
    var S = JSA.store;
    var f1 = studentFields(S.student('s1'));
    var f2 = studentFields(S.student('s2'));
    var pin = h('input', { class: 'input', type: 'password', inputmode: 'numeric', placeholder: 'Optional — e.g. 4 digits', autocomplete: 'new-password' });
    var start = h('input', { class: 'input', type: 'date', value: S.settings().courseStart });
    var cloudLink = (JSA.cloud && JSA.cloud.canUse()) ? h('div', { class: 'callout blue small' },
      '☁️ Already using JS Academy on another device? ',
      h('a', { href: '#', onClick: function (e) { e.preventDefault(); wiz.close(); JSA.cloud.signInDialog(); } }, 'Sign in to cloud sync instead'),
      ' and your students, progress and settings will appear here.') : null;
    var wiz = JSA.ui.modal({
      title: '👋 Welcome to JS Academy — quick setup',
      wide: true,
      content: h('div', { class: 'stack' },
        cloudLink,
        h('p', { class: 'muted mb-0' }, 'Tell the Academy about your two coders. You can change all of this later in Settings (Teacher mode).'),
        h('div', { class: 'grid grid-2' }, f1.el, f2.el),
        h('div', { class: 'card flat stack' },
          h('h3', { class: 'mb-0' }, '🎓 Teacher'),
          h('div', { class: 'form-grid' },
            h('div', { class: 'field' }, h('label', null, 'Teacher PIN'), pin, h('span', { class: 'tiny faint' }, 'Stops students peeking at answers in Teacher mode. It is a simple lock for honesty — not real security.')),
            h('div', { class: 'field' }, h('label', null, 'Course start date'), start, h('span', { class: 'tiny faint' }, 'Used to show "this week" in the 6-month timetable.'))))),
      actions: [{
        label: 'Save and start', class: 'btn-primary', onClick: function () {
          S.updateStudent('s1', f1.read());
          S.updateStudent('s2', f2.read());
          if (pin.value.trim()) S.setSetting('pinHash', U.hash(pin.value.trim()));
          if (start.value) S.setSetting('courseStart', start.value);
          S.state.firstRun = false;
          S.commit(null);
          onDone();
        }
      }],
      onClose: function () { if (S.state.firstRun) { S.state.firstRun = false; S.commit(null); } onDone(); }
    });
  }

  JSA.pages.profiles = {
    render: function (root) {
      var S = JSA.store;
      var wrap = h('div', { class: 'profiles' });
      var inner = h('div', { class: 'profiles-inner page-enter' });
      wrap.appendChild(inner);
      root.appendChild(wrap);
      function draw() {
        U.clear(inner);
        inner.appendChild(h('div', { class: 'row', style: { justifyContent: 'center', marginBottom: '22px' } },
          h('div', { class: 'brand-mark', style: { width: '54px', height: '54px', fontSize: '20px', borderRadius: '16px' } }, 'JS')));
        inner.appendChild(h('h1', null, 'Who\'s coding today?'));
        inner.appendChild(h('p', { class: 'lead' }, 'Pick your profile to continue your JavaScript adventure.'));
        var cards = h('div', { class: 'profile-cards' });
        S.studentIds().forEach(function (id) {
          var st = S.student(id);
          var stats = JSA.game.stats(id);
          var c = h('button', { class: 'card profile-card', style: { font: 'inherit', color: 'inherit' }, onClick: function () { JSA.switchTo(id); } },
            h('div', { class: 'avatar xl' }, st.avatar),
            h('h2', null, st.name),
            h('div', { class: 'pmeta' }, 'Age ' + st.age + ' · ' + stats.rank.emoji + ' ' + stats.rank.name),
            h('div', { class: 'row', style: { justifyContent: 'center', gap: '8px', marginBottom: '14px' } }, JSA.ui.pathPill(st.path), h('span', { class: 'pill yellow' }, '⭐ ' + stats.xp + ' XP')),
            JSA.ui.bar(stats.pct),
            h('div', { class: 'tiny faint mt-1' }, stats.pct + '% of the course complete'));
          cards.appendChild(c);
        });
        cards.appendChild(h('button', { class: 'card profile-card teacher', style: { font: 'inherit', color: 'inherit' }, onClick: function () { JSA.switchTo('teacher'); } },
          h('div', { class: 'avatar xl' }, '🎓'),
          h('h2', null, 'Teacher'),
          h('div', { class: 'pmeta' }, 'Progress, assignments, answers & guides'),
          h('div', { class: 'row', style: { justifyContent: 'center' } }, h('span', { class: 'pill' }, S.settings().pinHash ? '🔒 PIN protected' : '🔓 No PIN set'))));
        inner.appendChild(cards);
        inner.appendChild(footer);
        drawFooter();
      }
      var footer = h('p', { class: 'center faint small mt-3' });
      function drawFooter() {
        U.clear(footer);
        var c = JSA.cloud;
        if (c && c.user()) {
          footer.appendChild(document.createTextNode(c.statusText()));
        } else if (c && c.canUse()) {
          footer.appendChild(document.createTextNode('Progress is saved in this browser on this device. '));
          footer.appendChild(h('a', { href: '#', onClick: function (e) { e.preventDefault(); c.signInDialog(); } }, '☁️ Sign in to sync between devices'));
        } else {
          footer.appendChild(document.createTextNode('Progress is saved in this browser on this device. '));
          footer.appendChild(h('a', { href: 'README.md', target: '_blank' }, 'How to sync between devices'));
        }
      }
      draw();
      if (S.state.firstRun) setTimeout(function () { setupWizard(draw); }, 200);
      return S.on('cloud-status', drawFooter);
    }
  };
})();
