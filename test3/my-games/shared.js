/*
  Helpers shared by the My games page and the widget on the links page:
  game titles, covers (a real image, or a plain cover with the title), and
  the lists in the order they are shown.
*/
(function () {
  'use strict';

  var I = window.UniI18n || {
    t: function (k) { return k; }, isAr: function () { return false; }, onChange: function () {},
    fmtDate: function (d, o) { return d.toLocaleDateString('en-GB', o); }
  };
  var data = window.MY_GAMES || {};

  var PLATFORMS = {
    pc: ['p-pc', 'PC'],
    ps: ['p-ps', 'PlayStation'],
    xbox: ['p-xbox', 'Xbox'],
    switch: ['p-switch', 'Switch'],
    mac: ['p-mac', 'Mac'],
    ios: ['p-mac', 'iOS'],
    android: ['p-android', 'Android']
  };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function title(g) {
    if (g.placeholder && !g.title) return I.t('mg.placeholder.title');
    return (I.isAr() && g.title_ar) || g.title || '';
  }

  function parse(s) {
    var p = String(s).split('-');
    return new Date(+p[0], +p[1] - 1, +p[2] || 1);
  }

  // "28 Nov 2026" / "28 نوفمبر 2026"
  function date(s) {
    return I.fmtDate(parse(s), { day: 'numeric', month: 'short', year: 'numeric' });
  }

  // a cover: the image when there is one, otherwise a plain maroon cover
  // with a controller and the title (also used if the image fails to load)
  function cover(g, k) {
    var plain =
      '<span class="mgc-plain" style="--k:' + (k % 4) + '">' +
        '<svg aria-hidden="true"><use href="#i-gamepad"/></svg>' +
        '<span class="mgc-plain-title">' + esc(title(g)) + '</span>' +
      '</span>';
    var img = g.cover
      ? '<img src="' + esc(g.cover) + '" alt="" loading="lazy" decoding="async" onerror="this.remove()">'
      : '';
    var tag = g.placeholder ? '<span class="mgc-tag">' + esc(I.t('mg.placeholder')) + '</span>' : '';
    return '<span class="mgc' + (g.placeholder ? ' is-placeholder' : '') + '">' + plain + img + tag + '</span>';
  }

  function platforms(g) {
    return (g.platforms || []).filter(function (p) { return PLATFORMS[p]; });
  }

  function lists() {
    var finished = (data.finished || []).slice().sort(function (a, b) {
      return String(b.finished || '').localeCompare(String(a.finished || ''));
    });
    return {
      playing: (data.playing || []).slice(),
      finished: finished,
      want: (data.want || []).slice(),
      favorites: (data.favorites || []).slice()
    };
  }

  window.MyGamesUI = {
    I: I, PLATFORMS: PLATFORMS, esc: esc, title: title, date: date,
    cover: cover, platforms: platforms, lists: lists, data: data
  };
})();
