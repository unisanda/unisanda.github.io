/* The partners block on the home page: up to 6 of the partners marked
   home: true, in their order. Each one opens its card on /partners/. */
(function () {
  'use strict';

  var U = window.PartnersUI;
  var box = document.getElementById('homePartners');
  if (!U || !box) return;
  var picks = U.list().filter(function (p) { return p.home; }).slice(0, 6);
  box.hidden = !picks.length;
  var row = box.querySelector('.pt-row');
  row.style.setProperty('--n', picks.length);
  row.innerHTML = picks.map(function (p) {
    return '<li><a class="pt-logo" href="partners/#' + encodeURIComponent(p.id) + '" aria-label="' + U.esc(p.name) + '">' + U.plate(p, 'partners/', 'span') + '</a></li>';
  }).join('');
})();
