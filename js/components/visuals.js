/* =====================================================================
   Visual explanation renderer — turns lesson "visual" data into diagrams
   Types: boxes, array, object, flow, tree, steps, compare, table, nest,
          timeline, cards
   ===================================================================== */
(function () {
  'use strict';
  var JSA = (window.JSA = window.JSA || {});
  var U = JSA.util;
  var h = U.h;
  var md = U.md;
  var str = function (v) { return v === undefined || v === null ? '' : String(v); };

  var R = {
    boxes: function (v) {
      return h('div', { class: 'v-boxes' }, v.items.map(function (it) {
        return h('div', { class: 'v-box' },
          h('div', { class: 'lid' }, str(it.label)),
          h('div', { class: 'body' }, str(it.value)),
          it.note ? h('div', { class: 'note' }, it.note) : null);
      }));
    },
    array: function (v) {
      return h('div', { class: 'v-array' },
        v.name ? h('div', { class: 'name' }, v.name) : null,
        h('div', { class: 'cells' }, v.items.map(function (it, i) {
          var hl = Array.isArray(v.highlight) ? v.highlight.indexOf(i) !== -1 : v.highlight === i;
          return h('div', { class: 'v-cell' + (hl ? ' hl' : '') }, h('div', { class: 'val' }, str(it)), h('div', { class: 'idx' }, '[' + i + ']'));
        })));
    },
    object: function (v) {
      return h('div', { class: 'v-object' },
        h('div', { class: 'oname' }, (v.name ? v.name + ' = ' : '') + '{ }'),
        v.props.map(function (p) { return h('div', { class: 'prow' }, h('div', { class: 'pk' }, str(p.key)), h('div', { class: 'pv' }, str(p.value))); }));
    },
    flow: function (v) {
      var out = [];
      v.nodes.forEach(function (n, i) {
        if (i > 0) out.push(h('div', { class: 'v-arrow' }));
        var node = h('div', { class: 'v-node ' + n.kind }, h('span', { html: U.inlineMd(n.text) }));
        out.push(node);
        if (n.kind === 'decision' && (n.yes || n.no)) {
          out.push(h('div', { class: 'v-branches' },
            n.yes ? h('span', { class: 'v-branch yes', html: '✔ yes → ' + U.inlineMd(n.yes) }) : null,
            n.no ? h('span', { class: 'v-branch no', html: '✖ no → ' + U.inlineMd(n.no) }) : null));
        }
      });
      return h('div', { class: 'v-flow' }, out);
    },
    tree: function (v) {
      function node(n, root) {
        return h('li', null,
          h('span', { class: 'tnode' + (root ? ' root' : '') }, str(n.label), n.note ? h('small', null, n.note) : null),
          n.children && n.children.length ? h('ul', null, n.children.map(function (c) { return node(c, false); })) : null);
      }
      return h('div', { class: 'v-tree' }, h('ul', null, node(v.root, true)));
    },
    steps: function (v) {
      return h('div', { class: 'v-steps' }, v.items.map(function (s) {
        return h('div', { class: 'v-step' }, h('h5', { html: U.inlineMd(s.title) }), h('p', { html: md(s.text) }));
      }));
    },
    compare: function (v) {
      return h('div', { class: 'v-compare' }, v.columns.map(function (c) {
        return h('div', { class: 'v-col' }, h('h5', null, c.emoji ? h('span', null, c.emoji) : null, h('span', { html: U.inlineMd(c.title) })),
          h('ul', null, c.points.map(function (p) { return h('li', { html: md(p) }); })));
      }));
    },
    table: function (v) {
      return h('table', { class: 'v-table' },
        h('thead', null, h('tr', null, v.headers.map(function (x) { return h('th', { html: U.inlineMd(str(x)) }); }))),
        h('tbody', null, v.rows.map(function (r) { return h('tr', null, r.map(function (c) { return h('td', null, str(c)); })); })));
    },
    nest: function (v) {
      function box(n) {
        return h('div', { class: 'v-nest' },
          h('div', { class: 'nlabel', html: U.inlineMd(str(n.label)) }),
          n.items && n.items.length ? h('div', { class: 'nitems' }, n.items.map(function (it) { return h('code', null, str(it)); })) : null,
          (n.children || []).map(box));
      }
      return box(v.root);
    },
    timeline: function (v) {
      return h('div', { class: 'v-timeline' }, v.events.map(function (e) {
        return h('div', { class: 'v-ev' }, h('div', { class: 'elabel' }, str(e.label)), h('div', { class: 'etext', html: md(e.text) }));
      }));
    },
    cards: function (v) {
      return h('div', { class: 'v-cards' }, v.items.map(function (c) {
        return h('div', { class: 'v-card' }, c.emoji ? h('div', { class: 'em' }, c.emoji) : null, h('h5', { html: U.inlineMd(c.title) }), h('p', { html: md(c.text) }));
      }));
    }
  };

  function renderVisual(v) {
    var list = Array.isArray(v) ? v : [v];
    return h('div', null, list.filter(Boolean).map(function (vis) {
      var fn = R[vis.type];
      var inner;
      try { inner = fn ? fn(vis) : h('div', { class: 'muted' }, 'Diagram unavailable.'); } catch (e) { inner = h('div', { class: 'muted' }, 'Diagram unavailable.'); }
      return h('figure', { class: 'visual', style: { margin: 0 } }, inner, vis.caption ? h('figcaption', { class: 'visual-cap', html: U.inlineMd(vis.caption) }) : null);
    }));
  }

  JSA.renderVisual = renderVisual;
})();
