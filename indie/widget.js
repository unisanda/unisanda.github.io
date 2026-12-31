/* The Indie spotlight block on the home page: the first posters of games.js,
   or "coming soon" while there are none. */
(function () {
  'use strict';

  var I = window.UniI18n;
  var games = ((window.INDIE_SPOTLIGHT || {}).games || []).slice(0, 3);
  var shelf = document.getElementById('indieShelf');
  if (!shelf) return;

  function render() {
    shelf.textContent = '';
    if (!games.length) {
      var soon = document.createElement('span');
      soon.className = 'in-soon';
      soon.textContent = I.t('in.soon');
      shelf.appendChild(soon);
      return;
    }
    var box = document.createElement('span');
    box.className = 'mgw-covers';
    games.forEach(function (g) {
      var c = document.createElement('span'), img = document.createElement('img');
      c.className = 'mgc';
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      img.src = /^(https?:|\/)/.test(g.poster) ? g.poster : 'indie/' + g.poster;
      c.appendChild(img);
      box.appendChild(c);
    });
    shelf.appendChild(box);
  }

  render();
  I.onChange(render);
})();
