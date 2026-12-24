/*
  "My games" tile on the links page: a few covers from games.js, two from
  Currently playing and the two most recent from Recently finished.
  The tile and its "View my games" button both open my-games/.
*/
(function () {
  'use strict';

  var U = window.MyGamesUI;
  var shelf = document.getElementById('myGamesShelf');
  if (!U || !shelf) return;
  var I = U.I;

  // covers in the widget are a link's worth away from games.js
  function fix(g) {
    if (!g.cover || /^(https?:|\/)/.test(g.cover)) return g;
    var c = {};
    for (var k in g) c[k] = g[k];
    c.cover = 'my-games/' + g.cover;
    return c;
  }

  function group(key, games, start) {
    if (!games.length) return '';
    return '<span class="mgw-group">' +
      '<span class="mgw-cap">' + U.esc(I.t(key)) + '</span>' +
      '<span class="mgw-covers">' + games.map(function (g, k) {
        return U.cover(fix(g), start + k);
      }).join('') + '</span>' +
    '</span>';
  }

  function render() {
    var L = U.lists();
    shelf.innerHTML =
      group('mg.playing.short', L.playing.slice(0, 2), 0) +
      group('mg.finished.short', L.finished.slice(0, 2), 2);
    shelf.hidden = !shelf.innerHTML;
  }

  render();
  I.onChange(render);
})();
