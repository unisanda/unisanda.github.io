/*
  The bar at the top of every page: logo, awards badge, search, theme
  button and the row of page squares with its list.

  Loaded right after <body>, so the bar is there before the page is drawn.
  To add a page to the menu, add one line to PAGES below (and its name to
  i18n.js); it shows up on every page of the site.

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

  var ICONS = {
    'home': '<path d="M10.300 2.600a2.600 2.600 0 0 1 3.400 0l7.400 6.300A2.600 2.600 0 0 1 22 10.900v8.500a2.600 2.600 0 0 1-2.600 2.600H15.500a1 1 0 0 1-1-1v-4.500a2.500 2.500 0 0 0-5 0V21a1 1 0 0 1-1 1H4.600A2.600 2.600 0 0 1 2 19.400v-8.500a2.600 2.600 0 0 1 .900-2z"/>',
    'search': '<path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" d="M10.5 3.5a7 7 0 1 1 0 14 7 7 0 0 1 0-14zM16 16l4.5 4.5"/>',
    'close': '<path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" d="M6 6l12 12M18 6 6 18"/>',
    'trophy': '<path fill-rule="evenodd" d="M7 2.5h10V5h3.5v3a4.5 4.5 0 0 1-4.3 4.5 5.5 5.5 0 0 1-3 2.6V18H16v3.5H8V18h2.8v-2.9a5.5 5.5 0 0 1-3-2.6A4.5 4.5 0 0 1 3.5 8V5H7zm0 4.5H5.5V8A2.5 2.5 0 0 0 7 10.3zm10 0v3.3A2.5 2.5 0 0 0 18.5 8V7z"/>',
    'calendar': '<path d="M7 1.5a1 1 0 0 1 1 1V4h8V2.500a1 1 0 1 1 2 0V4h1.400A2.600 2.600 0 0 1 22 6.600v12.800A2.600 2.600 0 0 1 19.400 22H4.600A2.600 2.600 0 0 1 2 19.400V6.600A2.600 2.600 0 0 1 4.600 4H6V2.500a1 1 0 0 1 1-1zM4 10v9.400c0 .300.300.600.600.600h14.800c.300 0 .600-.300.600-.600V10zm3.500 2.500h3v3h-3z"/>',
    'gift': '<path d="M8 1.800c1.700 0 3.100 1 4 2.400.900-1.400 2.300-2.400 4-2.400a3.200 3.200 0 0 1 2.800 4.700H21a1.500 1.500 0 0 1 1.500 1.500v2A1.500 1.500 0 0 1 21 11.500h-8V6.500h-2v5H3A1.500 1.500 0 0 1 1.500 10V8A1.500 1.500 0 0 1 3 6.500h2.200A3.200 3.200 0 0 1 8 1.800zm0 2a1.200 1.200 0 0 0 0 2.400h2.700C10.300 4.900 9.300 3.800 8 3.800zm8 0c-1.300 0-2.300 1.100-2.700 2.400H16a1.200 1.200 0 0 0 0-2.400zM3 13.500h8v8.700H5.600A2.600 2.600 0 0 1 3 19.600zm10 0h8v6.100a2.600 2.600 0 0 1-2.600 2.600H13z"/>',
    'apps': '<path d="M4.600 2h4.800A2.600 2.600 0 0 1 12 4.600v4.800A2.600 2.600 0 0 1 9.400 12H4.600A2.600 2.600 0 0 1 2 9.400V4.600A2.600 2.600 0 0 1 4.600 2zm0 12h4.800a2.600 2.600 0 0 1 2.600 2.600v2.800A2.600 2.600 0 0 1 9.400 22H4.600A2.600 2.600 0 0 1 2 19.400v-2.800A2.600 2.600 0 0 1 4.600 14zm12-12h2.800A2.600 2.600 0 0 1 22 4.600v2.800A2.600 2.600 0 0 1 19.400 10h-2.800A2.600 2.600 0 0 1 14 7.400V4.600A2.600 2.600 0 0 1 16.600 2zm0 10h2.800a2.600 2.600 0 0 1 2.600 2.600v4.800a2.600 2.600 0 0 1-2.600 2.600h-2.800a2.600 2.600 0 0 1-2.600-2.600v-4.800a2.600 2.600 0 0 1 2.600-2.600z"/>',
    'users': '<path d="M9 3.5a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm8 1.5a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM9 13c4.1 0 7 2.2 7 5.2V20a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-1.8C2 15.2 4.9 13 9 13zm8.4.2c2.700.300 4.600 2 4.600 4.300V19a1 1 0 0 1-1 1h-3v-1.800c0-1.900-.900-3.600-2.400-4.800.600-.100 1.200-.200 1.800-.200z"/>',
    'gamepad': '<path fill-rule="evenodd" d="M7 6.5h10a5 5 0 0 1 4.9 6l-.9 4.4a2.6 2.6 0 0 1-4.6 1.1l-1.7-2.3H9.3L7.6 18a2.6 2.6 0 0 1-4.6-1.1l-.9-4.4A5 5 0 0 1 7 6.5zM7.4 9.2v1.7H5.7v1.6h1.7v1.7H9v-1.7h1.7v-1.6H9V9.2zm8.8.1a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2zm2 2.2a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2z"/>',
    'star': '<path d="M12 2.2l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"/>',
    'chev-down': '<path fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" d="M6 9.5l6 6 6-6"/>',
    'sun': '<path d="M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0-6a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0V2a1 1 0 0 1 1-1zm0 18a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0v-2a1 1 0 0 1 1-1zM1 12a1 1 0 0 1 1-1h2a1 1 0 1 1 0 2H2a1 1 0 0 1-1-1zm18 0a1 1 0 0 1 1-1h2a1 1 0 1 1 0 2h-2a1 1 0 0 1-1-1zM4.200 4.200a1 1 0 0 1 1.400 0L7 5.600A1 1 0 1 1 5.600 7L4.200 5.600a1 1 0 0 1 0-1.400zM17 17a1 1 0 0 1 1.400 0l1.400 1.400a1 1 0 1 1-1.400 1.400L17 18.400A1 1 0 0 1 17 17zm2.800-12.800a1 1 0 0 1 0 1.400L18.400 7A1 1 0 1 1 17 5.600l1.400-1.400a1 1 0 0 1 1.400 0zM7 17a1 1 0 0 1 0 1.400l-1.400 1.400a1 1 0 1 1-1.400-1.400L5.600 17A1 1 0 0 1 7 17z"/>',
    'moon': '<path d="M20.700 14.600A9 9 0 0 1 9.400 3.300a1 1 0 0 0-1.300-1.200 10.500 10.500 0 1 0 13.800 13.800 1 1 0 0 0-1.200-1.300z"/>'
  };

  var me = document.currentScript;
  var root = new URL('./', me.src).href;      // the site's home address

  function icon(name, cls) {
    return '<svg' + (cls ? ' class="' + cls + '"' : '') + ' aria-hidden="true"><use href="#n-' + name + '"/></svg>';
  }

  // texts come from i18n.js (data-i18n), which runs at the end of the page
  me.insertAdjacentHTML('beforebegin',
    '<svg class="sprite" width="0" height="0" aria-hidden="true" focusable="false">' +
      Object.keys(ICONS).map(function (k) {
        return '<symbol id="n-' + k + '" viewBox="0 0 24 24">' + ICONS[k] + '</symbol>';
      }).join('') +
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
