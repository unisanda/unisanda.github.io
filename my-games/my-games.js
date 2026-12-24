/*
  My games page: fills the three sections from games.js.
*/
(function () {
  'use strict';

  var U = window.MyGamesUI;
  var I = U.I;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function card(g, k, list) {
    var li = document.createElement('li');
    li.className = 'mg-card';
    li.style.setProperty('--i', k);
    // a game with a review opens it (same tab); otherwise its url, if any
    var rv = g.review && (window.REVIEWS || []).filter(function (r) { return r.id === g.review; })[0];
    var href = rv ? '../my-reviews/' + rv.id + '/' : g.url;
    var tag = href ? 'a' : 'div';
    var link = rv ? ' href="' + U.esc(href) + '"'
      : g.url ? ' href="' + U.esc(g.url) + '" target="_blank" rel="noopener"' : '';
    var plats = U.platforms(g);
    var names = plats.map(function (p) { return U.PLATFORMS[p][1]; });
    var date = list === 'finished' && g.finished ? U.date(g.finished) : '';

    li.innerHTML =
      '<' + tag + ' class="mg-card-in"' + link + '>' +
        U.cover(g, k) +
        (list === 'favorites'
          ? '<span class="mg-heart" title="' + U.esc(I.t('mg.favorite')) + '"><svg aria-hidden="true"><use href="#i-heart"/></svg></span>'
          : '') +
        (list === 'playing' ? '<span class="mg-now" aria-hidden="true"></span>' : '') +
        // score out of 10, as on Stash
        (g.rating != null
          ? '<span class="mg-rating" title="' + U.esc(I.t('mg.rating')) + '"><svg aria-hidden="true"><use href="#i-star"/></svg>' +
              U.esc(g.rating) + '</span>'
          : '') +
        '<span class="mg-info">' +
          '<span class="mg-name" dir="auto">' + U.esc(U.title(g)) +
            (g.dlc ? ' <span class="mg-dlc">DLC</span>' : '') +
            (g.tag ? ' <span class="mg-dlc">' + U.esc(g.tag) + '</span>' : '') + '</span>' +
          (plats.length
            ? '<span class="mg-plat">' +
                plats.map(function (p) {
                  return '<svg aria-hidden="true"><use href="#' + U.PLATFORMS[p][0] + '"/></svg>';
                }).join('') +
                '<span class="mg-plat-names">' + U.esc(names.join(' · ')) + '</span>' +
              '</span>'
            : '') +
          (date
            ? '<span class="mg-date"><svg aria-hidden="true"><use href="#i-check"/></svg>' +
                U.esc(I.t('mg.finishedOn') + ' ' + date) + '</span>'
            : '') +
          (rv
            ? '<span class="mg-review"><svg aria-hidden="true"><use href="#i-star"/></svg>' +
                U.esc(I.t('rv.by')) + '<svg class="mg-review-go" aria-hidden="true"><use href="#i-chev"/></svg></span>'
            : '') +
        '</span>' +
      '</' + tag + '>';
    if (href) {
      li.firstChild.setAttribute('aria-label', (rv ? I.t('rv.by') + ': ' : '') +
        U.title(g) + (g.dlc ? ' (DLC)' : '') + (g.tag ? ' (' + g.tag + ')' : '') + (names.length ? ', ' + names.join(', ') : '') +
        (date ? ', ' + I.t('mg.finishedOn') + ' ' + date : '') +
        (g.rating != null ? ', ' + I.t('mg.rating') + ' ' + g.rating + '/10' : ''));
    }
    bindTilt(li.firstChild);
    return li;
  }

  function render() {
    var L = U.lists();
    // link to the full list on Stash, when games.js has one
    var prof = document.getElementById('mgProfile');
    if (prof) {
      prof.hidden = !U.data.profile;
      if (U.data.profile) prof.href = U.data.profile;
    }
    ['playing', 'finished', 'want', 'favorites'].forEach(function (name) {
      var ul = document.querySelector('.mg-grid[data-list="' + name + '"]');
      var count = document.querySelector('.mg-count[data-list="' + name + '"]');
      var games = L[name];
      ul.innerHTML = '';
      count.textContent = games.length ? String(games.length) : '';
      if (!games.length) {
        var empty = document.createElement('li');
        empty.className = 'mg-empty';
        empty.textContent = I.t('mg.empty');
        ul.appendChild(empty);
        return;
      }
      games.forEach(function (g, k) { ul.appendChild(card(g, k, name)); });
    });
  }

  // the same gentle tilt as the cards on the other pages
  function bindTilt(el) {
    el.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse' || reduceMotion.matches) return;
      var r = el.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--ry', ((x - 0.5) * 10).toFixed(2) + 'deg');
      el.style.setProperty('--rx', ((0.5 - y) * 10).toFixed(2) + 'deg');
      el.classList.add('is-hover');
    });
    el.addEventListener('pointerleave', function () {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
      el.classList.remove('is-hover');
    });
  }

  render();
  I.onChange(render);
})();
