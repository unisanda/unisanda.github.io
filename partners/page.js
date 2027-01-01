/* /partners/: one card per partner in partners.js, with its works. */
(function () {
  'use strict';

  var U = window.PartnersUI;
  var I = U.I, esc = U.esc;
  var page = window.UniPage;
  var grid = document.getElementById('ptGrid');
  var partners = U.list();
  var byId = {};
  partners.forEach(function (p) { byId[p.id] = p; });

  var TYPES = ['publisher', 'studio', 'agency'], STATUS = ['ongoing', 'past'], KINDS = ['review', 'early', 'launch', 'giveaway'];
  function named(group, keys, v) { return keys.indexOf(v) !== -1 ? I.t(group + v) : v || ''; }

  function work(w) {
    var game = (w.game || '').trim();
    var label = U.text(w, 'label') || named('pt.kind.', KINDS, w.kind) || game;
    if (!label) return '';
    var name = '<span class="pt-work-name">' + esc(label) + (game && game !== label ? ' · <bdi>' + esc(game) + '</bdi>' : '') + '</span>';
    var via = w.via ? (byId[w.via] ? byId[w.via].name : w.via) : '';
    return '<li class="pt-work">' +
      (/^https?:\/\//.test(w.url || '')
        ? '<a href="' + esc(w.url) + '" target="_blank" rel="noopener">' + name + '<svg aria-hidden="true"><use href="#px-arrow"/></svg></a>'
        : name) +
      (via ? '<span class="pt-via">' + (game ? esc(I.t('pt.coverage')) + ' <bdi>' + esc(game) + '</bdi> ' : '') + esc(I.t(game ? 'pt.via' : 'pt.via.only')) + ' <bdi>' + esc(via) + '</bdi></span>' : '') +
    '</li>';
  }

  function card(p) {
    var type = named('pt.type.', TYPES, p.type);
    var status = STATUS.indexOf(p.status) !== -1 ? I.t('pt.status.' + p.status) : '';
    var note = U.text(p, 'note');
    var works = U.works.filter(function (w) { return (w.partners || []).indexOf(p.id) !== -1 || w.via === p.id; }).map(work).join('');
    return '<li class="pt-item" id="' + esc(p.id) + '" tabindex="-1"><article class="pt-card rv-body">' +
      U.plate(p, '', 'h2') +
      (p.logo ? '<h2 class="pt-name"><bdi>' + esc(p.name) + '</bdi></h2>' : '') +
      (type || status ? '<p class="pt-tags">' + (type ? '<span>' + esc(type) + '</span>' : '') + (status ? '<span class="pt-status is-' + p.status + '">' + esc(status) + '</span>' : '') + '</p>' : '') +
      (note ? '<p class="pt-note" dir="auto">' + esc(note) + '</p>' : '') +
      (works ? '<ul class="pt-works">' + works + '</ul>' : '') +
    '</article></li>';
  }

  function render() { grid.innerHTML = partners.map(card).join(''); mark(); }

  // the card in the address (/partners/#ubisoft): go to it and mark it
  function target() { try { return byId[decodeURIComponent(location.hash.slice(1))]; } catch (e) { return null; } }
  function mark() {
    var t = target();
    grid.querySelectorAll('.pt-item').forEach(function (li) { li.classList.toggle('is-target', !!t && li.id === t.id); });
  }
  function jump() {
    mark();
    var t = target(), li = t && document.getElementById(t.id);
    if (!li) return;
    li.scrollIntoView({ block: 'start', behavior: 'auto' });
    li.focus({ preventScroll: true });
  }

  render();
  I.onChange(render);
  // after site.js has put the new page at its top
  var timer = setTimeout(jump, 60);
  page.onLeave(function () { clearTimeout(timer); });
  window.addEventListener('hashchange', jump, { signal: page.signal });
})();
