/* The Indie spotlight page: one card per game in games.js. */
(function () {
  'use strict';

  var I = window.UniI18n;
  var games = (window.INDIE_SPOTLIGHT || {}).games || [];
  var list = document.getElementById('inList');
  var empty = document.getElementById('inEmpty');
  var PLATFORM = {
    pc: ['p-pc', 'PC'], ps: ['p-ps', 'PlayStation'], xbox: ['p-xbox', 'Xbox'], switch: ['p-switch', 'Nintendo Switch'],
    mac: ['p-mac', 'Mac'], ios: ['p-mac', 'iOS'], android: ['p-android', 'Android']
  };
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }

  function render() {
    empty.hidden = games.length > 0;
    list.hidden = !games.length;
    list.innerHTML = games.map(function (g, i) {
      return '<li class="in-item"><article class="in-card rv-body" style="--i:' + i + '">' +
        '<img class="in-poster" src="' + esc(g.poster) + '" alt="" width="600" height="900" loading="lazy" decoding="async">' +
        '<div class="in-text">' +
          '<h2 class="in-name"><bdi>' + esc(g.title) + '</bdi></h2>' +
          '<p class="in-dev">' + esc(I.t('in.by')) + ' <bdi>' + esc(g.developer) + '</bdi></p>' +
          '<p class="in-platforms">' + (g.platforms || []).map(function (p) {
            var x = PLATFORM[p];
            return x ? '<svg role="img" aria-label="' + x[1] + '"><use href="#' + x[0] + '"/></svg>' : '';
          }).join('') + '</p>' +
          '<p class="in-note" dir="auto">' + esc(I.pick(g, 'note') || '') + '</p>' +
          (g.url ? '<a class="in-link acct-follow" href="' + esc(g.url) + '" target="_blank" rel="noopener" aria-label="' + esc(g.title + ', ' + I.t(g.link === 'official' ? 'in.official' : 'in.store')) + '">' +
            esc(I.t(g.link === 'official' ? 'in.official' : 'in.store')) + '<svg aria-hidden="true"><use href="#px-arrow"/></svg></a>' : '') +
        '</div>' +
      '</article></li>';
    }).join('');
  }

  render();
  I.onChange(render);
})();
