/*
  Section rail of the links page: one icon per section on the side of the
  screen. Tap to jump there; the icon of the section on screen lights up
  while scrolling. The menu and the search are in site.js.
*/
(function () {
  'use strict';

  var page = window.UniPage;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  var rail = document.getElementById('sectionRail');
  // the rail is switched off for now (hidden in index.html); remove
  // `hidden` from #sectionRail and .rail-handle to bring it back
  if (rail && !rail.hidden) (function () {
  var btns = Array.prototype.slice.call(rail.querySelectorAll('.rail-btn'));
  var sections = btns.map(function (b) { return document.getElementById(b.dataset.target); });

  function setActive(id) {
    btns.forEach(function (b) {
      var on = b.dataset.target === id;
      b.classList.toggle('is-active', on);
      if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
  }

  btns.forEach(function (b, k) {
    b.addEventListener('click', function (e) {
      e.preventDefault();
      var top = sections[k].getBoundingClientRect().top + window.scrollY - 16;
      window.scrollTo({ top: k === 0 ? 0 : top, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
      setActive(b.dataset.target);
    });
  });

  // the section whose top half is in view is the active one
  function onScroll() {
    var mid = window.innerHeight * 0.45;
    var current = sections[0].id;
    sections.forEach(function (s) { if (s.getBoundingClientRect().top <= mid) current = s.id; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      current = sections[sections.length - 1].id;   // reached the bottom
    }
    setActive(current);
  }
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { ticking = false; onScroll(); });
  }, { passive: true, signal: page.signal });
  window.addEventListener('resize', onScroll, { signal: page.signal });
  onScroll();

  // the rail slides in when the visitor scrolls, touches or moves over the
  // page, and tucks away again after a short pause
  var hideTimer = 0;
  var hovering = false;
  function show() {
    rail.classList.add('is-shown');
    clearTimeout(hideTimer);
    hideTimer = setTimeout(function () {
      if (!hovering && !rail.contains(document.activeElement)) rail.classList.remove('is-shown');
    }, 1200);   // hide 1.2 s after the last scroll, touch or mouse move
  }
  ['scroll', 'touchstart', 'wheel', 'keydown'].forEach(function (ev) {
    window.addEventListener(ev, show, { passive: true, signal: page.signal });
  });
  var lastMove = 0;
  window.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    var now = Date.now();
    if (now - lastMove > 150) { lastMove = now; show(); }
  }, { passive: true, signal: page.signal });
  rail.addEventListener('pointerenter', function () { hovering = true; show(); });
  rail.addEventListener('pointerleave', function () { hovering = false; show(); });
  rail.addEventListener('focusin', show);
  rail.addEventListener('focusout', show);
  })();
})();
