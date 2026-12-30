/*
  What the bar at the top of every page does (the bar itself is built in
  nav.js), and moving between pages without reloading:

  - A click on a link to another page of the site fetches that page, fades
    the content out, swaps it and fades the new one in. The bar, the waves,
    the language and the theme stay as they are.
  - Each page is still a normal page with its own address: opening it
    directly, refreshing, sharing and the back button all work. If anything
    goes wrong the link simply opens the normal way.
  - Only what is inside <div id="view"> is swapped. Scripts marked
    data-shared stay; the page's own scripts run again on every visit.
*/
(function () {
  'use strict';

  var NAV = window.UniNav;
  var I = window.UniI18n;
  var ROOT = NAV.root;
  var html = document.documentElement;
  var view = document.getElementById('view');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- logo: a flash of lightning on click ---------- */

  var brand = document.getElementById('brand');
  var zapTimer = 0;
  brand.addEventListener('click', function () {
    brand.classList.remove('is-zap');
    void brand.offsetWidth;          // restart the flash
    brand.classList.add('is-zap');
    clearTimeout(zapTimer);
    zapTimer = setTimeout(function () { brand.classList.remove('is-zap'); }, 550);
  });

  /* ---------- awards badge: only while voting is open ---------- */

  // the moment voting closes: midnight in Saudi Arabia (UTC+3) after the last day
  NAV.voteEnd = function (v) {
    var p = String((v && v.closes) || '').split('-');
    return p.length === 3 ? Date.UTC(+p[0], +p[1] - 1, +p[2] + 1, -3) : 0;
  };

  (function () {
    var v = window.UNI_VOTE;
    if (!v || !v.endpoint || v.open === false) return;
    var end = NAV.voteEnd(v);
    if (end && Date.now() >= end) return;
    document.getElementById('awardPill').hidden = false;
  })();

  /* ---------- the look: smooth (default) or pixel ---------- */

  function look() { return html.dataset.look === 'pixel' ? 'pixel' : 'soft'; }
  function syncLook() {
    var now = look();
    document.querySelectorAll('[data-look-set]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-look-set') === now ? 'true' : 'false');
    });
    // the button at the end of the home page offers the other one
    document.querySelectorAll('[data-look-toggle] span').forEach(function (t) {
      t.setAttribute('data-i18n', now === 'pixel' ? 'look.toSoft' : 'look.toPixel');
      t.textContent = I.t(t.getAttribute('data-i18n'));
    });
  }
  function setLook(name) {
    if (name === look()) return;
    html.dataset.look = name;
    try { localStorage.setItem('uni-look', name); } catch (e) {}
    document.getElementById('uniSprite').innerHTML = window.UniIcons.sprite(name);
    document.querySelectorAll('use[href^="#px-"]').forEach(function (u) { u.setAttribute('href', u.getAttribute('href')); });
    syncLook();
    view.classList.remove('is-entering');
    void view.offsetWidth;
    view.classList.add('is-entering');
    setTimeout(function () { view.classList.remove('is-entering'); }, 450);
    window.dispatchEvent(new Event('resize'));   // sizes changed: the tiles' wave lines are drawn again
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-look-set], [data-look-toggle]');
    if (b) setLook(b.getAttribute('data-look-set') || (look() === 'pixel' ? 'soft' : 'pixel'));
  });

  /* ---------- pages menu: squares + list that opens downward ---------- */

  var more = document.getElementById('pagesMore');
  var list = document.getElementById('pagesList');
  var nav = document.getElementById('pagesNav');
  function setOpen(open) {
    more.setAttribute('aria-expanded', open ? 'true' : 'false');
    nav.classList.toggle('is-open', open);
    var k = open ? 'pages.less' : 'pages.more';
    more.setAttribute('aria-label', I.t(k));
    more.title = I.t(k);
    if (open) {
      list.hidden = false;
      requestAnimationFrame(function () { list.classList.add('is-open'); });
    } else {
      list.classList.remove('is-open');
      setTimeout(function () { if (!nav.classList.contains('is-open')) list.hidden = true; }, reduceMotion.matches ? 0 : 280);
    }
  }
  more.addEventListener('click', function () { setOpen(more.getAttribute('aria-expanded') !== 'true'); });
  document.addEventListener('click', function (e) {
    if (nav.classList.contains('is-open') && !nav.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); more.focus(); }
  });
  I.onChange(function () { setOpen(nav.classList.contains('is-open')); }, true);

  // light up the square of the page on screen (a review counts as My reviews)
  function markCurrent(url) {
    var here = keyOf(url);
    document.querySelectorAll('[data-nav]').forEach(function (a) {
      var on = a.href === ROOT ? here === ROOT : here.indexOf(a.href) === 0;
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }

  // Phones and tablets have the squares on a second row: it tucks away while
  // scrolling down and comes back on scrolling up. (Computers show one row;
  // styles.css ignores nav-tucked there.)
  var lastY = window.scrollY;
  function onScroll() {
    var y = Math.max(0, window.scrollY);
    html.classList.toggle('is-scrolled', y > 12);
    if (y < 80 || y < lastY - 6) html.classList.remove('nav-tucked');
    else if (y > lastY + 6 && !nav.classList.contains('is-open') && !nav.querySelector(':focus-visible')) html.classList.add('nav-tucked');
    else return;                     // tiny movements add up instead of being lost
    lastY = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- search ---------- */

  // A code from shortcuts.json (e.g. "1") opens its link on Enter; any other
  // text lists matching links and pages. "/" opens it from the keyboard.

  var toggle = document.getElementById('searchToggle');
  var panel = document.getElementById('searchPanel');
  var input = document.getElementById('searchInput');
  var results = document.getElementById('searchResults');
  var hint = document.getElementById('searchHint');
  var closeBtn = document.getElementById('searchClose');
  var codes = {};
  var picked = -1;

  fetch(ROOT + 'shortcuts.json', { cache: 'no-cache' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) {
      var c = (d && d.codes) || {};
      Object.keys(c).forEach(function (k) {
        var v = typeof c[k] === 'string' ? { url: c[k] } : c[k];
        if (v && v.url) codes[k.trim().toLowerCase()] = v;
      });
    })
    .catch(function () {});

  // everything a visitor might look for: the home page's link tiles (read
  // from the home page itself, wherever the visitor is) and the pages
  var homeTiles = null;
  function readTiles(host) {
    return Array.prototype.map.call(host.querySelectorAll('.tile'), function (t) {
      // most tiles are links; the My games tile holds its link inside
      var a = t.matches('a[href]') ? t : t.querySelector('a[href]');
      return a && {
        label: t.querySelector('.tile-label'), sub: t.querySelector('.tile-sub'),
        url: new URL(a.getAttribute('href'), ROOT).href, external: a.target === '_blank'
      };
    }).filter(Boolean);
  }
  function getTiles() {
    if (homeTiles) return;
    load(ROOT).then(function (p) {
      var box = document.createElement('template');
      box.innerHTML = p.html;
      homeTiles = readTiles(box.content);
      if (!panel.hidden) update();
    }).catch(function () {});
  }
  function say(el) {
    if (!el) return '';
    var k = el.getAttribute('data-i18n');
    return (k ? I.t(k) : el.textContent).trim();
  }
  function items() {
    var seen = {};
    var list = (homeTiles || []).map(function (t) {
      seen[t.url] = 1;
      return { name: say(t.label), sub: say(t.sub), url: t.url, external: t.external };
    });
    NAV.pages.forEach(function (p) {
      var url = ROOT + p.href;
      if (!seen[url]) list.push({ name: I.t(p.key), sub: '', url: url, external: false });
    });
    return list;
  }

  function norm(s) { return String(s).toLowerCase().replace(/\s+/g, ' ').trim(); }

  function openItem(url, external) {
    hint.textContent = I.t('search.opening');
    if (external) window.open(url, '_blank', 'noopener');
    else { closeSearch(); go(url); }
  }

  var matches = [];
  function update() {
    var q = norm(input.value);
    results.innerHTML = '';
    matches = [];
    picked = -1;
    if (!q) { hint.textContent = ''; return; }
    var code = codes[q];
    if (code) {
      matches.push({ name: code.label || code.url, sub: I.t('search.code') + ' ' + input.value.trim(), url: code.url, external: true, code: true });
    }
    items().forEach(function (it) {
      if (norm(it.name + ' ' + it.sub).indexOf(q) !== -1) matches.push(it);
    });
    matches.slice(0, 6).forEach(function (m, k) {
      var li = document.createElement('li');
      li.className = 'search-item' + (m.code ? ' is-code' : '');
      li.setAttribute('role', 'option');
      li.id = 'sr-' + k;
      var a = document.createElement('a');
      a.href = m.url;
      if (m.external) { a.target = '_blank'; a.rel = 'noopener'; }
      a.innerHTML = '<span class="sr-name"></span><span class="sr-sub" dir="auto"></span>';
      a.querySelector('.sr-name').textContent = m.name;
      a.querySelector('.sr-sub').textContent = m.sub;
      li.appendChild(a);
      results.appendChild(li);
    });
    hint.textContent = matches.length ? I.t('search.go') : I.t('search.none');
    if (matches.length) highlight(0);
  }

  function highlight(k) {
    picked = k;
    results.querySelectorAll('.search-item').forEach(function (li, j) {
      li.classList.toggle('is-picked', j === k);
      li.setAttribute('aria-selected', j === k ? 'true' : 'false');
    });
    input.setAttribute('aria-activedescendant', k >= 0 ? 'sr-' + k : '');
  }

  var lastFocus = null;
  function open() {
    getTiles();
    lastFocus = document.activeElement;
    panel.hidden = false;
    requestAnimationFrame(function () { panel.classList.add('is-open'); });
    toggle.setAttribute('aria-expanded', 'true');
    document.documentElement.classList.add('search-on');
    setTimeout(function () { input.focus(); input.select(); }, 30);   // typing replaces the last search
  }
  function closeSearch() {
    panel.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    document.documentElement.classList.remove('search-on');
    setTimeout(function () { panel.hidden = true; }, reduceMotion.matches ? 0 : 250);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  toggle.addEventListener('click', function () { if (panel.hidden) open(); else closeSearch(); });
  closeBtn.addEventListener('click', function (e) { e.preventDefault(); closeSearch(); });
  panel.addEventListener('click', function (e) { if (e.target === panel) closeSearch(); });
  input.addEventListener('input', update);
  input.addEventListener('keydown', function (e) {
    var n = Math.min(matches.length, 6);
    if (e.key === 'Escape') { e.preventDefault(); closeSearch(); }
    else if (e.key === 'ArrowDown' && n) { e.preventDefault(); highlight((picked + 1) % n); }
    else if (e.key === 'ArrowUp' && n) { e.preventDefault(); highlight((picked - 1 + n) % n); }
    else if (e.key === 'Enter') {
      e.preventDefault();
      var m = matches[picked >= 0 ? picked : 0];
      if (m) openItem(m.url, m.external);
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && panel.hidden && !/input|textarea/i.test((e.target.tagName || ''))) { e.preventDefault(); open(); }
  });

  I.onChange(function () { if (!panel.hidden) update(); }, true);

  /* ---------- fetching pages ---------- */

  var KEEP = 10 * 60 * 1000;         // how long a fetched page is reused
  var pages = {};                    // address -> { at, promise }
  var sources = {};                  // script address -> promise of its text

  function keyOf(url) {
    var u = new URL(url, location.href);
    return u.origin + u.pathname.replace(/index\.html$/, '');
  }

  function ours(url) {               // a page this script can swap in
    var k = keyOf(url);
    if (k === ROOT) return true;
    return NAV.pages.some(function (p) { return p.href && k.indexOf(ROOT + p.href) === 0; }) && /\/$/.test(k);
  }

  function text(url) {
    return fetch(url).then(function (r) {
      if (!r.ok) throw new Error(url + ' ' + r.status);
      return r.text().then(function (t) { return { url: r.url || url, text: t }; });
    });
  }

  // Each page's stylesheet is known by its full address in data-page. (The
  // address in href is relative on the first page, so its meaning would
  // change as soon as the visitor moves to another folder.)
  function pageStyles() { return Array.prototype.slice.call(document.querySelectorAll('link[data-page]')); }

  function loadStyle(href) {
    if (pageStyles().some(function (l) { return l.getAttribute('data-page') === href; })) return null;
    return new Promise(function (ok, no) {
      var l = document.createElement('link');
      l.rel = 'stylesheet';
      l.media = 'not all';           // loaded, but off until its page is shown
      l.setAttribute('data-page', href);
      l.onload = ok;
      l.onerror = function () { l.remove(); no(new Error(href)); };
      l.href = href;
      document.head.appendChild(l);
    });
  }

  function loadScript(src) {
    if (!sources[src]) {
      sources[src] = text(src).then(function (r) { return r.text; });
      sources[src].catch(function () { delete sources[src]; });
    }
    return sources[src];
  }

  function load(url) {
    var k = keyOf(url);
    if (pages[k] && Date.now() - pages[k].at < KEEP) return pages[k].promise;
    var promise = text(k).then(function (r) {
      var doc = new DOMParser().parseFromString(r.text, 'text/html');
      var v = doc.getElementById('view');
      var bar = doc.querySelector('script[src*="nav.js"]');
      function abs(u) { return new URL(u, r.url).href; }
      // the site was updated since this tab was opened: load it afresh
      if (!v || !bar || abs(bar.getAttribute('src')) !== NAV.version) throw new Error('reload');
      var title = doc.querySelector('title');
      var desc = doc.querySelector('meta[name="description"]');
      var data = {};
      Array.prototype.forEach.call(doc.body.attributes, function (a) { if (a.name.indexOf('data-') === 0) data[a.name] = a.value; });
      var page = {
        key: keyOf(r.url),
        title: title ? title.textContent : 'Unisanda',
        titleKey: title && title.getAttribute('data-i18n'),
        desc: desc ? desc.content : '',
        bodyClass: doc.body.className,
        data: data,
        html: v.innerHTML,
        styles: Array.prototype.map.call(doc.querySelectorAll('link[data-page]'), function (l) { return abs(l.getAttribute('href')); }),
        scripts: Array.prototype.map.call(doc.querySelectorAll('body script[src]:not([data-shared])'), function (s) { return abs(s.getAttribute('src')); })
      };
      return Promise.all(page.styles.map(loadStyle).concat(page.scripts.map(loadScript))).then(function (all) {
        page.code = all.slice(page.styles.length);
        return page;
      });
    });
    pages[k] = { at: Date.now(), promise: promise };
    promise.catch(function () { delete pages[k]; });
    return promise;
  }

  /* ---------- showing a page ---------- */

  function show(page) {
    window.UniPage.leave();
    window.UniPage = NAV.newPage();
    html.classList.remove('about-on', 'nav-tucked');

    var title = document.querySelector('title');
    title.textContent = page.title;
    if (page.titleKey) title.setAttribute('data-i18n', page.titleKey); else title.removeAttribute('data-i18n');
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.content = page.desc;

    pageStyles().forEach(function (l) { l.media = page.styles.indexOf(l.getAttribute('data-page')) !== -1 ? 'all' : 'not all'; });

    var body = document.body;
    Array.prototype.slice.call(body.attributes).forEach(function (a) { if (a.name.indexOf('data-') === 0) body.removeAttribute(a.name); });
    Object.keys(page.data).forEach(function (n) { body.setAttribute(n, page.data[n]); });
    body.className = page.bodyClass;

    view.innerHTML = page.html;
    I.apply();
    page.scripts.forEach(function (src, k) {
      var s = document.createElement('script');
      s.textContent = page.code[k] + '\n//# sourceURL=' + src;
      view.appendChild(s);
    });
    markCurrent(page.key);
    syncLook();
  }

  /* ---------- moving between pages ---------- */

  // where the visitor was on each history entry, to come back to it
  var spots = {};
  var nextId = Date.now();
  var entry;
  var current = keyOf(location.href);
  var trip = 0;                      // only the latest click counts

  function stamp() {
    entry = nextId++;
    history.replaceState({ uni: entry }, '', location.href);
  }

  function scrollBack(y) {
    var until = Date.now() + 1500;   // lists that load late need a moment to get their height
    var stop = false;
    function quit() { stop = true; }
    ['wheel', 'touchstart', 'keydown'].forEach(function (ev) { window.addEventListener(ev, quit, { once: true, passive: true }); });
    (function again() {
      if (stop) return;
      window.scrollTo(0, y);
      if (Math.abs(window.scrollY - y) > 2 && Date.now() < until) requestAnimationFrame(again);
    })();
  }

  function wait(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }

  // url: where to; back: the history entry being returned to, if any
  function travel(url, back) {
    var mine = ++trip;
    var slow = setTimeout(function () { html.classList.add('is-loading'); }, 180);
    setOpen(false);
    markCurrent(url);

    var limit = wait(9000).then(function () { throw new Error('slow'); });
    Promise.race([load(url), limit]).then(function (page) {
      if (mine !== trip) return;
      clearTimeout(slow);
      html.classList.remove('is-loading');
      view.classList.remove('is-entering');
      view.classList.add('is-leaving');
      return wait(reduceMotion.matches ? 0 : 150).then(function () {
        if (mine !== trip) return;
        if (back) entry = back;
        else {
          spots[entry] = window.scrollY;
          entry = nextId++;
          var to = new URL(url, location.href);
          history.pushState({ uni: entry }, '', page.key + to.search + to.hash);
        }
        current = page.key;
        show(page);
        lastY = 0;
        window.scrollTo(0, 0);
        if (back && spots[back]) scrollBack(spots[back]);
        onScroll();
        view.classList.remove('is-leaving');
        void view.offsetWidth;
        view.classList.add('is-entering');
        setTimeout(function () { if (mine === trip) view.classList.remove('is-entering'); }, 450);
        if (!back) view.focus({ preventScroll: true });
      });
    }).catch(function () {
      if (mine !== trip) return;
      // back/forward already changed the address
      if (back) location.reload(); else location.href = url;
    });
  }

  function go(url) {
    if (!ours(url)) { location.href = url; return; }
    if (keyOf(url) === current) {
      trip++;                        // drop a move that is still loading
      html.classList.remove('is-loading');
      view.classList.remove('is-leaving');
      markCurrent(current);
      setOpen(false);
      window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
      return;
    }
    travel(url);
  }

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
    if (a.getAttribute('href').charAt(0) === '#') { spots[entry] = window.scrollY; return; }   // a jump inside the page
    if (!ours(a.href)) return;
    e.preventDefault();
    go(a.href);
  });

  window.addEventListener('popstate', function (e) {
    var id = e.state && e.state.uni;
    if (keyOf(location.href) === current) {
      trip++;
      html.classList.remove('is-loading');
      view.classList.remove('is-leaving');
      markCurrent(current);
      if (id) { entry = id; if (spots[id] != null) scrollBack(spots[id]); }
      else stamp();                  // a jump inside the page made a new entry
      return;
    }
    spots[entry] = window.scrollY;
    if (!id) { id = nextId++; history.replaceState({ uni: id }, '', location.href); }
    travel(location.href, id);
  });

  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
    // a real refresh keeps its place the browser's own way
    window.addEventListener('pagehide', function () { history.scrollRestoration = 'auto'; });
    window.addEventListener('pageshow', function () { history.scrollRestoration = 'manual'; });
  }

  // get a page ready as soon as the visitor points at its link…
  function ready(e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (a && !a.target && ours(a.href) && keyOf(a.href) !== current) load(a.href).catch(function () {});
  }
  ['pointerover', 'touchstart', 'focusin'].forEach(function (ev) { document.addEventListener(ev, ready, { passive: true }); });

  // …and all of them, one by one, once this page has settled
  window.addEventListener('load', function () {
    var net = navigator.connection || {};
    if (net.saveData || /2g/.test(net.effectiveType || '')) return;
    setTimeout(function () {
      NAV.pages.reduce(function (before, p) {
        return before.then(function () { return keyOf(ROOT + p.href) === current ? null : load(ROOT + p.href).catch(function () {}); });
      }, Promise.resolve());
    }, 1500);
  });

  view.tabIndex = -1;
  syncLook();
  pageStyles().forEach(function (l) { l.setAttribute('data-page', l.href); l.media = 'all'; });
  stamp();
  markCurrent(location.href);
  onScroll();
})();
