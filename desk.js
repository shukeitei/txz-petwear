// Inquiry desk routing: ?d=w → wholesale desk (persisted), ?d=h → default desk.
(function () {
  var DESKS = {
    h: { email: 'huiting@hafodpet.com', name: 'Huiting' },
    w: { email: 'wholesale@hafodpet.com', name: 'Mia' }
  };
  var KEY = 'hafod_desk';
  var code = 'h';
  try {
    var q = new URLSearchParams(location.search).get('d');
    if (q && DESKS[q]) {
      code = q;
      try { localStorage.setItem(KEY, q); } catch (_) {}
    } else {
      var saved = null;
      try { saved = localStorage.getItem(KEY); } catch (_) {}
      if (saved && DESKS[saved]) code = saved;
    }
  } catch (_) {}

  var desk = DESKS[code];
  window.HAFOD_DESK = desk;
  if (code === 'h') return;

  var base = DESKS.h;
  function swap(root) {
    root.querySelectorAll('a[href^="mailto:' + base.email + '"]').forEach(function (a) {
      a.setAttribute('href', a.getAttribute('href')
        .replace(base.email, desk.email)
        .replace('Hi%20' + base.name, 'Hi%20' + desk.name));
    });
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    var node;
    while ((node = walker.nextNode())) {
      var t = node.nodeValue;
      if (t.indexOf(base.email) !== -1 || t.indexOf('Email ' + base.name) !== -1) {
        node.nodeValue = t.split(base.email).join(desk.email)
          .split('Email ' + base.name).join('Email ' + desk.name);
      }
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { swap(document.body); });
  } else {
    swap(document.body);
  }
})();
