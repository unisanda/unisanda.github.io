(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ----------------------------------------------------------
     Flowing wave lines (endless loop)
     ---------------------------------------------------------- */
  var canvas = document.getElementById('waves');
  var ctx = canvas.getContext('2d');
  var W = 0, H = 0, dpr = 1;
  var lineColor = '', lineHiColor = '';
  var rafId = 0;

  // Every term completes a whole number of cycles in LOOP seconds,
  // so the motion repeats seamlessly forever.
  var LOOP = 60;
  var TAU = Math.PI * 2;
  function speed(cycles) { return (TAU * cycles) / LOOP; }

  // Each line is a flat row pushed up/down by a smooth field. Because the
  // field also changes with the row position, neighbouring lines squeeze
  // together and spread apart like contour lines.
  var TERMS = [
    { amp: 58, kx: 0.0019, ky: 0.0058, w: speed(1),  ph: 0.0 },
    { amp: 30, kx: 0.0041, ky: -0.0086, w: -speed(2), ph: 1.7 },
    { amp: 15, kx: 0.0083, ky: 0.0040, w: speed(3),  ph: 4.1 },
    { amp: 22, kx: -0.0011, ky: 0.0031, w: speed(1), ph: 2.6 }
  ];

  function readColors() {
    var cs = getComputedStyle(root);
    lineColor = cs.getPropertyValue('--wave').trim() || 'rgba(0,0,0,.25)';
    lineHiColor = cs.getPropertyValue('--wave-hi').trim() || 'rgba(255,255,255,.06)';
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw(performance.now());
  }

  function draw(now) {
    var t = now / 1000;
    var spacing = W < 700 ? 15 : 17;
    var step = W < 700 ? 14 : 18;
    var pad = 130;
    var scale = W < 700 ? 0.7 : 1; // gentler waves on small screens
    var n = TERMS.length;

    ctx.clearRect(0, 0, W, H);
    ctx.lineWidth = 1.15;
    ctx.lineJoin = 'round';

    var row = 0;
    for (var y0 = -pad; y0 <= H + pad; y0 += spacing, row++) {
      ctx.beginPath();
      for (var x = -step; x <= W + step; x += step) {
        var y = y0;
        for (var i = 0; i < n; i++) {
          var k = TERMS[i];
          y += k.amp * scale * Math.sin(x * k.kx / scale + y0 * k.ky + k.w * t + k.ph);
        }
        if (x === -step) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = row % 6 === 0 ? lineHiColor : lineColor;
      ctx.stroke();
    }
  }

  function frame(now) {
    draw(now);
    rafId = requestAnimationFrame(frame);
  }

  function start() {
    cancelAnimationFrame(rafId);
    if (root.dataset.look === 'manga') return;      // no waves to draw
    // the night look keeps its lines still, to save the battery
    if (reduceMotion.matches || document.hidden || root.dataset.look === 'night') {
      draw(0);
    } else {
      rafId = requestAnimationFrame(frame);
    }
  }

  readColors();
  resize();
  start();

  var resizeTimer = 0;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 80);
  });
  document.addEventListener('visibilitychange', start);
  if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', start);

  /* ----------------------------------------------------------
     Background colour switch (maroon / paper)
     ---------------------------------------------------------- */
  var toggle = document.getElementById('themeToggle');
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  // these looks remember their own side of the sun/moon button; the browser
  // bar takes the colour of the page: [first side, other side]
  var OWN = { manga: ['#f6f3ec', '#0f0f10'], night: ['#000000', '#000000'], neon: ['#0a0714', '#050c0b'] };
  function own() { return OWN[root.dataset.look]; }
  function themeKey() { return own() ? 'uni-theme-' + root.dataset.look : 'uni-theme'; }

  function applyTheme(name) {
    root.dataset.theme = name;
    if (themeMeta) themeMeta.content = (own() || ['#5a2530', '#f6efed'])[name === 'paper' ? 1 : 0];
    readColors();
    start();
  }

  toggle.addEventListener('click', function () {
    var next = root.dataset.theme === 'paper' ? 'maroon' : 'paper';
    applyTheme(next);
    try { localStorage.setItem(themeKey(), next); } catch (e) {}
  });
  applyTheme(root.dataset.theme === 'paper' ? 'paper' : 'maroon');

  // site.js calls this after changing the look
  window.UniTheme = {
    refresh: function () {
      var saved = null;
      try { saved = localStorage.getItem(themeKey()); } catch (e) {}
      applyTheme(saved === 'paper' ? 'paper' : 'maroon');
    }
  };
})();
