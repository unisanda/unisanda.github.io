/*
  The Unisanda loader: the unicorn logo with lightning striking around it,
  one bolt after another, and "Loading…" under it. Styles are in styles.css
  (search for "Unisanda loader").

  Use it while a page waits for data:

    var wait = UniLoader.show(host);          // inside `host`
    fetch(...).then(draw).then(wait.done, wait.done);

  - The loader only appears if the wait lasts longer than a moment
    (250 ms), so fast loads never flash it.
  - done() removes it (safe to call more than once, or after the host was
    emptied).

  Options for show(target, options):
    place   'in' (default: appended inside target) or 'before' (placed
            just before target)
    size    'md' (default), 'lg' or 'sm'
    delay   ms before it appears (default 250)
    onShow  called when it actually appears, e.g. to add placeholder cards

  UniLoader.make({ size, label, decorative }) returns just the element.
  For example the small one-colour version inside a button whose text
  already says "Sending…" (decorative: no text of its own):
    button.appendChild(UniLoader.make({ size: 'sm', decorative: true }));

  UniLoader.ghosts(n, className) returns n shimmering placeholder blocks.
*/
(function () {
  'use strict';

  var I = window.UniI18n || { t: function (k) { return k === 'loading' ? 'Loading' : k; } };
  // assets/logo.png sits next to this file
  var here = (document.currentScript && document.currentScript.src) || location.href;
  var LOGO = new URL('assets/logo.png', here).href;

  // the six bolts around the logo, clockwise from the top right
  var BOLTS = [
    '136,66 148,58 144,50 160,40 157,33 168,26 166,18 178,10',
    '150,96 166,92 164,84 182,82 180,74 198,72',
    '150,128 162,134 158,141 175,149 171,156 183,162 180,170 194,178',
    '104,160 98,172 106,176 96,188 104,192 98,200',
    '52,120 38,124 42,132 24,140 28,147 15,153 18,160 4,166',
    '70,58 60,46 66,42 54,28 60,24 48,8'
  ];

  function make(opts) {
    opts = opts || {};
    var size = opts.size || 'md';
    var el = document.createElement('span');
    el.className = 'uni-loader uni-loader--' + size;
    var text = I.t('loading');
    // decorative: next to text that already says what is happening
    if (opts.decorative) { el.setAttribute('aria-hidden', 'true'); text = ''; }
    else el.setAttribute('role', 'status');
    el.innerHTML =
      '<span class="uni-loader-mark" aria-hidden="true">' +
        '<span class="uni-loader-glow"></span>' +
        '<svg class="uni-loader-bolts" viewBox="0 0 200 200">' +
          BOLTS.map(function (p, k) { return '<polyline style="--k:' + k + '" points="' + p + '"/>'; }).join('') +
        '</svg>' +
        // small = one-colour silhouette that takes the text colour around it
        (size === 'sm'
          ? '<span class="uni-loader-sil" style="-webkit-mask-image:url(\'' + LOGO + '\');mask-image:url(\'' + LOGO + '\')"></span>'
          : '<img class="uni-loader-logo" src="' + LOGO + '" alt="" width="161" height="161">') +
      '</span>' +
      (opts.decorative ? ''
        : opts.label === false
        ? '<span class="visually-hidden">' + text + '</span>'
        : '<span class="uni-loader-text">' + text + '<span class="uni-loader-dots" aria-hidden="true"><i>.</i><i>.</i><i>.</i></span></span>');
    return el;
  }

  function show(target, opts) {
    opts = opts || {};
    var el = null;
    var finished = false;
    var timer = setTimeout(function () {
      if (finished || !target) return;
      if (opts.place === 'before' && !target.parentNode) return;
      el = make(opts);
      el.classList.add('uni-loader--block');
      if (opts.place === 'before') target.parentNode.insertBefore(el, target);
      else target.appendChild(el);
      if (opts.onShow) opts.onShow(el);
    }, opts.delay == null ? 250 : opts.delay);
    return {
      done: function () {
        finished = true;
        clearTimeout(timer);
        if (el && el.parentNode) el.parentNode.removeChild(el);
        el = null;
      }
    };
  }

  function ghosts(n, className) {
    var list = [];
    for (var k = 0; k < n; k++) {
      var g = document.createElement('span');
      g.className = 'uni-ghost' + (className ? ' ' + className : '');
      g.setAttribute('aria-hidden', 'true');
      g.style.setProperty('--k', k);
      list.push(g);
    }
    return list;
  }

  window.UniLoader = { make: make, show: show, ghosts: ghosts };
})();
