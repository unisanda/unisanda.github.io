/* What the home page block (widget.js) and /partners/ (page.js) share. */
(function () {
  'use strict';

  var I = window.UniI18n;
  var data = window.PARTNERS || {};

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  // the visitor's language, or the other one when only that is filled in
  function text(o, field) {
    var en = (o[field] || '').trim(), ar = (o[field + '_ar'] || '').trim();
    return I.isAr() ? ar || en : en || ar;
  }
  function list() {
    return (data.partners || []).filter(function (p) { return p.id && p.name; })
      .map(function (p, i) { return { p: p, i: i, order: p.order == null || p.order === '' ? 1e6 : +p.order }; })
      .sort(function (a, b) { return a.order - b.order || a.i - b.i; })
      .map(function (x) { return x.p; });
  }
  // the logo on its plate; without one, the name takes its place
  function plate(p, base, nameTag) {
    if (!p.logo) return '<' + nameTag + ' class="pt-plate pt-plate--name"><bdi>' + esc(p.name) + '</bdi></' + nameTag + '>';
    var src = /^(https?:|\/)/.test(p.logo) ? p.logo : base + p.logo;
    return '<span class="pt-plate pt-plate--' + (p.logoBg === 'dark' ? 'dark' : 'light') + '"><img src="' + esc(src) + '" alt="" loading="lazy" decoding="async"></span>';
  }

  window.PartnersUI = { I: I, esc: esc, text: text, list: list, plate: plate, works: data.works || [] };
})();
