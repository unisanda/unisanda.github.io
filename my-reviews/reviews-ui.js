/*
  Draws the reviews list (my-reviews/) or one review (my-reviews/<id>/),
  from reviews.js. The page says which with <body data-review="<id>">,
  and where my-reviews/ is with data-base ("" or "../").
*/
(function () {
  'use strict';

  var I = window.UniI18n || {
    t: function (k) { return k; }, isAr: function () { return false; }, onChange: function () {}
  };
  var list = window.REVIEWS || [];
  var body = document.body;
  var base = body.getAttribute('data-base') || '';
  var id = body.getAttribute('data-review');

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function path(p) { return p && !/^(https?:|\/)/.test(p) ? base + p : p; }
  function pick(v) { return v && typeof v === 'object' ? (I.isAr() ? v.ar : v.en) || v.en || v.ar : v; }
  function typeLabel(r) { return I.t(r.type === 'full' ? 'rv.full' : 'rv.quick'); }
  function typePill(r) {
    return '<span class="rv-type' + (r.type === 'full' ? ' is-full' : '') + '">' + esc(typeLabel(r)) + '</span>';
  }

  /* ---------- the list ---------- */

  function renderList() {
    var ul = document.getElementById('rvList');
    ul.innerHTML = '';
    if (!list.length) {
      ul.innerHTML = '<li class="rv-empty">' + esc(I.t('rv.empty')) + '</li>';
      return;
    }
    list.forEach(function (r, k) {
      var li = document.createElement('li');
      li.className = 'rv-item';
      li.style.setProperty('--i', k);
      li.innerHTML =
        '<a href="' + esc(base + r.id + '/') + '">' +
          '<span class="rv-item-cover">' +
            '<img src="' + esc(path(r.cover || r.art)) + '" alt="" loading="lazy" decoding="async">' +
            typePill(r) +
            '<span class="rv-scoreball" aria-hidden="true">' + esc(r.score) + '</span>' +
          '</span>' +
          '<span class="rv-item-name" dir="auto">' + esc(r.game) + '</span>' +
          '<span class="rv-item-sub">' + esc(I.t('rv.score') + ' ' + r.score + '/10' +
            (r.dlc ? ' · DLC' : '')) + '</span>' +
        '</a>';
      li.firstChild.setAttribute('aria-label',
        r.game + ', ' + typeLabel(r) + ', ' + I.t('rv.score') + ' ' + r.score + '/10');
      ul.appendChild(li);
    });
  }

  /* ---------- one review ---------- */

  function renderReview() {
    var main = document.getElementById('rvReview');
    var r = list.filter(function (x) { return x.id === id; })[0];
    if (!r) {
      main.innerHTML = '<p class="rv-empty">' + esc(I.t('rv.notfound')) + '</p>';
      return;
    }
    document.title = r.game + ' — ' + I.t('rv.by') + ' — Unisanda';

    var facts = [];
    if (r.dlc && r.base) {
      facts.push('<li><svg aria-hidden="true"><use href="#i-gamepad"/></svg>' +
        '<span>' + esc(I.t('rv.dlcOf')) + ' <bdi>' + esc(r.base) + '</bdi></span></li>');
    }
    if (r.playtime) {
      facts.push('<li><svg aria-hidden="true"><use href="#i-clock"/></svg>' +
        '<span>' + esc(I.t('rv.playtime')) + ': ' + esc(pick(r.playtime)) + '</span></li>');
    }

    var ui = I.isAr() ? 'ar' : 'en';
    var written = r.lang || 'ar';
    // the reader's language when there is a translation, else as written
    var useTr = written !== ui && r.translation && r.translation.length;
    var shown = useTr ? ui : written;
    var text = ((useTr ? r.translation : r.body) || []).map(function (b) {
      return typeof b === 'string' ? '<p>' + esc(b) + '</p>' : '<h3>' + esc(b.h) + '</h3>';
    }).join('');
    var note = shown !== ui
      ? '<p class="rv-note">' + esc(I.t(shown === 'ar' ? 'rv.inArabic' : 'rv.inEnglish')) + '</p>'
      : '';

    main.innerHTML =
      '<div class="rv-review">' +
        '<aside class="rv-side">' +
          '<img class="rv-art" src="' + esc(path(r.art)) + '" alt="' + esc(r.game) + '" width="725" height="760">' +
          '<div class="rv-score"' + (r.shot ? ' style="background-image:url(\'' + esc(path(r.shot)) + '\')"' : '') + '>' +
            '<span class="rv-score-num">' + esc(r.score) + '<small>/10</small></span>' +
            '<span class="rv-score-label">' + esc(I.t('rv.score')) + '</span>' +
          '</div>' +
        '</aside>' +
        '<article class="rv-content">' +
          typePill(r) +
          '<h1 class="rv-h1" dir="auto">' + esc(r.game) + '</h1>' +
          '<p class="rv-kicker">' + esc(I.t('rv.by')) + '</p>' +
          (facts.length ? '<ul class="rv-facts">' + facts.join('') + '</ul>' : '') +
          '<section class="rv-body">' +
            '<h2 class="rv-label">' + esc(I.t('rv.experience')) + '</h2>' +
            note +
            '<div class="rv-text" lang="' + esc(shown) + '" dir="' + (shown === 'en' ? 'ltr' : 'rtl') + '">' + text + '</div>' +
          '</section>' +
          '<div class="rv-foot">' +
            '<a class="rv-btn" href="' + esc(base) + '"><svg class="flip" aria-hidden="true"><use href="#i-chev"/></svg>' + esc(I.t('rv.all')) + '</a>' +
            '<a class="rv-btn" href="' + esc(base + '../my-games/') + '"><svg aria-hidden="true"><use href="#i-gamepad"/></svg>' + esc(I.t('nav.mygames')) + '</a>' +
            (r.store ? '<a class="rv-btn" href="' + esc(r.store) + '" target="_blank" rel="noopener">' + esc(I.t('rv.store')) +
              '<svg class="flip" aria-hidden="true"><use href="#i-ext"/></svg></a>' : '') +
          '</div>' +
        '</article>' +
      '</div>';
  }

  var draw = id ? renderReview : renderList;
  draw();
  I.onChange(draw);
})();
