/*
  Lightning from the corner logo.
  When the visitor points at (or taps) a link tile, a page card or one of
  the top buttons, a jagged bolt jumps from the logo to it, the logo
  flashes and the target glows for a moment. Clicking the logo scrolls
  back to the top.
*/
(function () {
  'use strict';

  var brand = document.getElementById('brand');
  var layer = document.getElementById('zapLayer');
  if (!brand || !layer) return;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var NS = 'http://www.w3.org/2000/svg';

  brand.addEventListener('click', function (e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    flash();
  });

  function flash() {
    brand.classList.remove('is-zap');
    void brand.offsetWidth;          // restart the animation
    brand.classList.add('is-zap');
    clearTimeout(flash.t);
    flash.t = setTimeout(function () { brand.classList.remove('is-zap'); }, 550);
  }

  // a jagged line from a to b: the middle points wander sideways
  function jag(ax, ay, bx, by, rough) {
    var dx = bx - ax, dy = by - ay;
    var len = Math.sqrt(dx * dx + dy * dy) || 1;
    var nx = -dy / len, ny = dx / len;
    var steps = Math.max(5, Math.min(14, Math.round(len / 38)));
    var pts = [[ax, ay]];
    for (var i = 1; i < steps; i++) {
      var t = i / steps;
      var off = (Math.random() * 2 - 1) * len * rough * Math.sin(Math.PI * t);
      pts.push([ax + dx * t + nx * off, ay + dy * t + ny * off]);
    }
    pts.push([bx, by]);
    return pts;
  }
  function d(pts) {
    return pts.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('');
  }
  function path(cls, pts) {
    var p = document.createElementNS(NS, 'path');
    p.setAttribute('class', cls);
    p.setAttribute('d', d(pts));
    return p;
  }

  var last = 0;
  function strike(target) {
    if (reduceMotion.matches) return;
    var now = Date.now();
    if (now - last < 260) return;
    last = now;

    var lr = brand.querySelector('img').getBoundingClientRect();
    var tr = target.getBoundingClientRect();
    if (tr.bottom < 0 || tr.top > window.innerHeight) return;
    var ax = lr.left + lr.width / 2, ay = lr.top + lr.height * 0.55;
    // aim at the near side of the target, a little inside it
    var bx = Math.max(tr.left + 14, Math.min(ax, tr.right - 14));
    var by = Math.max(tr.top + 10, Math.min(ay, tr.bottom - 10));
    if (Math.abs(bx - ax) < 30 && Math.abs(by - ay) < 30) return;

    var main = jag(ax, ay, bx, by, 0.09);
    var g = document.createElementNS(NS, 'g');
    g.appendChild(path('zap-halo', main));
    g.appendChild(path('zap-core', main));
    // one or two short forks off the main bolt
    for (var k = 0; k < 2; k++) {
      var at = main[2 + Math.floor(Math.random() * (main.length - 4))];
      if (!at) continue;
      var ang = Math.atan2(by - ay, bx - ax) + (Math.random() < 0.5 ? -1 : 1) * (0.5 + Math.random() * 0.5);
      var l = 30 + Math.random() * 50;
      g.appendChild(path('zap-branch', jag(at[0], at[1], at[0] + Math.cos(ang) * l, at[1] + Math.sin(ang) * l, 0.2)));
    }
    layer.appendChild(g);
    setTimeout(function () { g.remove(); }, 460);

    flash();
    target.classList.remove('is-struck');
    void target.offsetWidth;
    target.classList.add('is-struck');
    setTimeout(function () { target.classList.remove('is-struck'); }, 520);
  }

  var SELECTOR = '.tile, a.page-sq, .pages-more, .pl-item, .theme-toggle, .search-toggle, .lang-switch';
  document.querySelectorAll(SELECTOR).forEach(function (el) {
    el.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') strike(el); });
    el.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') strike(el); });
    el.addEventListener('focus', function () { if (el.matches(':focus-visible')) strike(el); });
  });
  // the language switch is added by i18n.js, so look for it once more later
  setTimeout(function () {
    var ls = document.querySelector('.lang-switch');
    if (ls && !ls._zap) {
      ls._zap = true;
      ls.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') strike(ls); });
      ls.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') strike(ls); });
    }
  }, 0);
})();
