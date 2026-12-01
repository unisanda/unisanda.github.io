/*
  Corner logo: the bolts around it flicker on their own (CSS). Clicking the
  logo flashes it and scrolls back to the top. Bolts no longer jump to the
  buttons and tiles.
*/
(function () {
  'use strict';

  var brand = document.getElementById('brand');
  if (!brand) return;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  brand.addEventListener('click', function (e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    brand.classList.remove('is-zap');
    void brand.offsetWidth;          // restart the flash
    brand.classList.add('is-zap');
    clearTimeout(brand._t);
    brand._t = setTimeout(function () { brand.classList.remove('is-zap'); }, 550);
  });
})();
