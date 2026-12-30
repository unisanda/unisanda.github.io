/*
  The bar at the top of every page: logo, awards badge, search, theme
  button and the row of page squares with its list.

  Loaded right after <body>, so the bar is there before the page is drawn.
  To add a page to the menu, add one line to PAGES below, its name to
  i18n.js and its icon to pixel-icons.js; it shows up on every page.

  What the bar does (menu, search, moving between pages) is in site.js.
*/
(function () {
  'use strict';

  var PAGES = [
    { href: '',                key: 'nav.home',     icon: 'home' },
    { href: 'upcoming-games/', key: 'nav.upcoming', icon: 'calendar', pill: true },
    { href: 'free-games/',     key: 'nav.free',     icon: 'gift',     pill: true },
    { href: 'useful-apps/',    key: 'nav.apps',     icon: 'apps',     pill: true },
    { href: 'accounts/',       key: 'nav.accounts', icon: 'users',    pill: true },
    { href: 'my-games/',       key: 'nav.mygames',  icon: 'gamepad',  pill: true },
    { href: 'my-reviews/',     key: 'nav.reviews',  icon: 'star',     pill: true },
    { href: 'vote/',           key: 'nav.vote',     icon: 'trophy',   pill: true }
  ];

  var me = document.currentScript;
  var root = new URL('./', me.src).href;      // the site's home address

  function icon(name, cls) {
    return '<svg' + (cls ? ' class="' + cls + '"' : '') + ' aria-hidden="true"><use href="#px-n-' + name + '"/></svg>';
  }

  // texts come from i18n.js (data-i18n), which runs at the end of the page
  me.insertAdjacentHTML('beforebegin',
    '<svg class="sprite" id="uniSprite" width="0" height="0" aria-hidden="true" focusable="false">' +
      window.UniIcons.sprite(document.documentElement.dataset.look) +   // pixel-icons.js
    '</svg>' +
    '<canvas class="waves" id="waves" aria-hidden="true"></canvas>' +
    '<div class="vignette" aria-hidden="true"></div>' +
    '<div class="nav-shade" aria-hidden="true"></div>' +
    '<div class="nav-progress" aria-hidden="true"></div>' +

    '<a class="brand" id="brand" href="' + root + '" data-i18n-attr="aria-label:nav.home;title:nav.home">' +
      '<span class="logo">' +
        '<span class="logo-glow" aria-hidden="true"></span>' +
        '<svg class="logo-bolts" viewBox="0 0 200 200" aria-hidden="true">' +
          '<polyline class="bolt bolt-a" points="136,66 148,58 144,50 160,40 157,33 168,26 166,18 178,10"/>' +
          '<polyline class="bolt bolt-b" points="52,120 38,124 42,132 24,140 28,147 15,153 18,160 4,166"/>' +
          '<polyline class="bolt bolt-c" points="150,128 162,134 158,141 175,149 171,156 183,162 180,170 194,178"/>' +
          '<polyline class="bolt bolt-d" points="70,58 60,46 66,42 54,28 60,24 48,8"/>' +
          '<polyline class="bolt bolt-e" points="104,160 98,172 106,176 96,188 104,192 98,200"/>' +
          '<polyline class="bolt bolt-f" points="150,96 166,92 164,84 182,82 180,74 198,72"/>' +
        '</svg>' +
        '<img src="' + root + 'assets/logo.png" width="161" height="161" alt="Unisanda">' +
      '</span>' +
    '</a>' +

    '<nav class="pages" id="pagesNav" data-i18n-attr="aria-label:explore">' +
      '<ul class="pages-row">' +
        PAGES.map(function (p, k) {
          return '<li><a class="page-sq" href="' + root + p.href + '" data-nav data-i18n-attr="aria-label:' + p.key + ';title:' + p.key + '" style="--k:' + k + '">' + icon(p.icon) + '</a></li>';
        }).join('') +
        '<li><button class="page-sq pages-more" id="pagesMore" type="button" aria-expanded="false" aria-controls="pagesList" data-i18n-attr="aria-label:pages.more;title:pages.more">' + icon('chev-down') + '</button></li>' +
      '</ul>' +
      '<div class="pages-list" id="pagesList" hidden>' +
        '<p class="pl-title" data-i18n="explore"></p>' +
        '<ul>' +
          PAGES.map(function (p) {
            return '<li><a class="pl-item" href="' + root + p.href + '" data-nav>' +
              '<span class="pl-icon">' + icon(p.icon) + '</span>' +
              '<span class="pl-name" data-i18n="' + p.key + '"></span>' +
              (p.pill ? '<span class="pl-pill" data-i18n="pill.new"></span>' : '') +
            '</a></li>';
          }).join('') +
        '</ul>' +
        // the looks: remembered on the visitor's device
        '<div class="look" role="group" data-i18n-attr="aria-label:look.label">' +
          '<span class="look-label" data-i18n="look.label"></span>' +
          '<button type="button" data-look-set="soft" data-i18n="look.soft"></button>' +
          '<button type="button" data-look-set="pixel" data-i18n="look.pixel"></button>' +
          '<button type="button" data-look-set="manga" data-i18n="look.manga"></button>' +
          '<button type="button" data-look-set="night" data-i18n="look.night"></button>' +
          '<button type="button" data-look-set="neon" data-i18n="look.neon"></button>' +
        '</div>' +
      '</div>' +
    '</nav>' +

    // shown only while voting is open (site.js reads vote/polls.js)
    '<div class="award-slot">' +
      '<a class="award-pill" id="awardPill" href="' + root + 'vote/" hidden data-i18n-attr="aria-label:award.aria">' +
        icon('trophy', 'award-cup') +
        '<span class="award-text" aria-hidden="true">' +
          '<span class="award-live"><i></i><span data-i18n="award.live"></span></span>' +
          '<span class="award-name award-name--short" data-i18n="award.short"></span>' +
          '<span class="award-name award-name--full" data-i18n="award.full"></span>' +
        '</span>' +
      '</a>' +
    '</div>' +

    '<button class="search-toggle" id="searchToggle" type="button" data-i18n-attr="aria-label:search.open;title:search.open" aria-haspopup="dialog" aria-controls="searchPanel">' + icon('search') + '</button>' +
    // i18n.js puts the language switch just before this button
    '<button class="theme-toggle" id="themeToggle" type="button" data-i18n-attr="aria-label:theme;title:theme">' +
      icon('sun', 'icon-sun') + icon('moon', 'icon-moon') +
    '</button>' +

    '<div class="search-panel" id="searchPanel" role="dialog" aria-modal="true" aria-labelledby="searchLabel" hidden>' +
      '<div class="search-box">' +
        '<label class="search-field">' +
          '<span class="visually-hidden" id="searchLabel" data-i18n="search.label"></span>' +
          icon('search') +
          '<input id="searchInput" type="search" enterkeyhint="go" autocomplete="off" spellcheck="false" data-i18n-attr="placeholder:search.placeholder">' +
          '<button class="search-close" id="searchClose" type="button" data-i18n-attr="aria-label:search.close">' + icon('close') + '</button>' +
        '</label>' +
        '<ul class="search-results" id="searchResults" role="listbox" aria-labelledby="searchLabel"></ul>' +
        '<p class="search-hint" id="searchHint" aria-live="polite"></p>' +
      '</div>' +
    '</div>');

  /*
    The page on screen. Moving to another page replaces only the content
    (site.js), so a page's scripts must stop what they started:
      var page = window.UniPage;
      window.addEventListener('resize', fn, { signal: page.signal });
      page.onLeave(function () { clearInterval(timer); });
    page.left is true once the visitor has moved on.
  */
  function newPage() {
    var ctrl = window.AbortController ? new AbortController() : null;
    var fns = [];
    var page = {
      left: false,
      signal: ctrl ? ctrl.signal : undefined,
      onLeave: function (fn) { fns.push(fn); },
      leave: function () {
        page.left = true;
        if (ctrl) ctrl.abort();
        fns.splice(0).forEach(function (fn) { try { fn(); } catch (e) { setTimeout(function () { throw e; }); } });
      }
    };
    return page;
  }

  window.UniPage = newPage();
  window.UniNav = { root: root, pages: PAGES, version: me.src, newPage: newPage };
})();
